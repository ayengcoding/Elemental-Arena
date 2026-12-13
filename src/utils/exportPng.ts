import JSZip from 'jszip';
import { AssetDefinition, AssetState } from '../types/assets';

/**
 * Serializes an inline SVG element (or hidden render node) to a transparent PNG Blob
 * at exact target Roblox pixel dimensions.
 */
export async function svgElementToPngBlob(
  svgElement: SVGSVGElement,
  targetWidth: number,
  targetHeight: number,
  transparent: boolean
): Promise<Blob> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  clone.setAttribute('width', String(targetWidth));
  clone.setAttribute('height', String(targetHeight));

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await loadImage(url);
    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    if (!transparent) {
      ctx.fillStyle = '#0B0D18';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
    } else {
      ctx.clearRect(0, 0, targetWidth, targetHeight);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('PNG export failed'));
      }, 'image/png');
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function fetchImageAsBlob(url: string): Promise<Blob> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch artwork: ${url}`);
  return await res.blob();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

export function triggerDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getExportFileName(asset: AssetDefinition, state?: AssetState): string {
  const ext = asset.isRasterArtwork ? 'jpg' : 'png';
  if (state && asset.states && asset.states.length > 0) {
    return `${asset.fileBaseName}_${state}.${ext}`;
  }
  return `${asset.fileBaseName}.${ext}`;
}

export function downloadSvgSource(svgElement: SVGSVGElement, fileName: string): void {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const serializer = new XMLSerializer();
  const str = serializer.serializeToString(clone);
  const blob = new Blob([str], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, fileName.replace(/\.(png|jpg)$/i, '.svg'));
}

export async function exportAssetsAsZip(
  assets: AssetDefinition[],
  renderSvgNode: (asset: AssetDefinition, state: AssetState) => SVGSVGElement | null,
  zipFileName: string,
  onProgress?: (done: number, total: number) => void
): Promise<void> {
  const zip = new JSZip();

  const tasks: Array<{ asset: AssetDefinition; state: AssetState }> = [];
  for (const asset of assets) {
    if (asset.states && asset.states.length > 0) {
      for (const st of asset.states) {
        tasks.push({ asset, state: st });
      }
    } else {
      tasks.push({ asset, state: 'default' });
    }
  }

  const manifest: Array<Record<string, unknown>> = [];

  for (let i = 0; i < tasks.length; i++) {
    const { asset, state } = tasks[i];
    const fileName = getExportFileName(asset, asset.states ? state : undefined);
    const fullPath = `${asset.folder}/${fileName}`;

    if (asset.isRasterArtwork && asset.rasterUrl) {
      const blob = await fetchImageAsBlob(asset.rasterUrl);
      zip.file(fullPath, blob);
    } else {
      const svgEl = renderSvgNode(asset, state);
      if (svgEl) {
        const pngBlob = await svgElementToPngBlob(
          svgEl,
          asset.width,
          asset.height,
          asset.transparent
        );
        zip.file(fullPath, pngBlob);
      }
    }

    manifest.push({
      path: fullPath,
      name: asset.name,
      folder: asset.folder,
      batch: asset.batch,
      state: asset.states ? state : 'default',
      dimensions: `${asset.width}x${asset.height}`,
      aspectRatio: asset.aspectRatio,
      transparent: asset.transparent,
      robloxClass: asset.robloxClass,
      scaleType: asset.scaleType,
      sliceCenter: asset.sliceCenter ?? null,
      usage: asset.usage,
    });

    onProgress?.(i + 1, tasks.length);
  }

  zip.file(
    'ROBLOX_ASSET_MANIFEST.json',
    JSON.stringify(
      {
        project: 'ELEMENTAL ARENA',
        generatedAt: new Date().toISOString(),
        totalFiles: manifest.length,
        assets: manifest,
      },
      null,
      2
    )
  );

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(zipBlob, zipFileName);
}
