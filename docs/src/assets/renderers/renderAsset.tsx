import React from 'react';
import { AssetDefinition, AssetState } from '../../types/assets';
import { renderBatch1Asset } from './batch1Lobby';
import { renderBatch2Asset } from './batch2HeroMatchmaking';
import { renderBatch3Asset } from './batch3LoadingScreen';
import { renderBatch4Asset } from './batch4InGameHud';
import { renderBatch5Asset } from './batch5ScoreboardResults';
import { renderBatch6Asset } from './batch6GeneralComponents';

export function renderAssetVisual(
  asset: AssetDefinition,
  state: AssetState = 'default',
  uidPrefix = 'asset',
  className = 'w-full h-full object-contain'
): React.ReactElement {
  if (asset.isRasterArtwork && asset.rasterUrl) {
    return (
      <img
        src={asset.rasterUrl}
        alt={asset.name}
        referrerPolicy="no-referrer"
        className={`${className} rounded-md`}
      />
    );
  }

  let el: React.ReactElement | null = null;
  switch (asset.batch) {
    case 'batch1':
      el = renderBatch1Asset(asset.id, state, uidPrefix);
      break;
    case 'batch2':
      el = renderBatch2Asset(asset.id, state, uidPrefix);
      break;
    case 'batch3':
      el = renderBatch3Asset(asset.id, state, uidPrefix);
      break;
    case 'batch4':
      el = renderBatch4Asset(asset.id, state, uidPrefix);
      break;
    case 'batch5':
      el = renderBatch5Asset(asset.id, state, uidPrefix);
      break;
    case 'batch6':
      el = renderBatch6Asset(asset.id, state, uidPrefix);
      break;
  }

  if (!el) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
        {asset.name}
      </div>
    );
  }

  return React.cloneElement(el as React.ReactElement<{ className?: string }>, {
    className,
  });
}
