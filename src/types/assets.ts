export type BatchId =
  | 'batch1'
  | 'batch2'
  | 'batch3'
  | 'batch4'
  | 'batch5'
  | 'batch6';

export type FolderId =
  | '01_Branding'
  | '02_Lobby'
  | '03_Profile'
  | '04_Navigation'
  | '05_GameModes'
  | '06_HeroSelection'
  | '07_Matchmaking'
  | '08_LoadingScreen'
  | '09_InGame_PlayerHUD'
  | '10_InGame_Joystick'
  | '11_InGame_Skills'
  | '12_InGame_Items'
  | '13_InGame_Minimap'
  | '14_InGame_Indicators'
  | '15_Scoreboard'
  | '16_MatchResults'
  | '17_General_Components';

export type AssetState =
  | 'default'
  | 'hover'
  | 'selected'
  | 'pressed'
  | 'disabled'
  | 'cooldown'
  | 'ready';

export type RobloxClass = 'ImageLabel' | 'ImageButton';
export type RobloxScaleType = 'Fit' | 'Stretch' | 'Slice' | 'Crop';

export interface AssetDefinition {
  id: string;
  name: string;
  fileBaseName: string;
  batch: BatchId;
  folder: FolderId;
  subGroup: string;
  width: number;
  height: number;
  aspectRatio: string;
  transparent: boolean;
  robloxClass: RobloxClass;
  scaleType: RobloxScaleType;
  sliceCenter?: string;
  usage: string;
  states?: AssetState[];
  isRasterArtwork?: boolean;
  rasterUrl?: string;
}

export interface BatchMeta {
  id: BatchId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  folders: FolderId[];
}

export interface FolderMeta {
  id: FolderId;
  title: string;
  batch: BatchId;
}
