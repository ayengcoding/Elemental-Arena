import JSZip from 'jszip';
import { LOBBY_ASSET_MANIFEST } from '../assets/lobbySvg';
import { svgToTransparentPngBlob, triggerDownload } from './exportPng';

export const LOBBY_HIERARCHY_NODES: Array<{
  path: string;
  depth: number;
  name: string;
  className: string;
  asset?: string;
  purpose: string;
}> = [
  { path: 'LobbyGui', depth: 0, name: 'LobbyGui', className: 'ScreenGui', purpose: 'Root lobby interface container inside StarterGui.' },
  { path: 'LobbyGui.Background', depth: 1, name: 'Background', className: 'Frame', purpose: 'Full-viewport backdrop layer behind interactive menus.' },
  { path: 'LobbyGui.Background.BackgroundImage', depth: 2, name: 'BackgroundImage', className: 'ImageLabel', asset: 'bg_lobby.png', purpose: '1920×1080 astral purple-blue background gradient.' },
  { path: 'LobbyGui.Background.CharacterArtwork', depth: 2, name: 'CharacterArtwork', className: 'ImageLabel', purpose: 'Featured hero transparent cutout or ViewportFrame.' },
  { path: 'LobbyGui.Background.WaveOverlay', depth: 2, name: 'WaveOverlay', className: 'ImageLabel', asset: 'wave_overlay.png', purpose: 'Bottom luminous silk wave decoration.' },
  { path: 'LobbyGui.TopBar', depth: 1, name: 'TopBar', className: 'Frame', purpose: 'Top status bar containing profile, currencies, and utilities.' },
  { path: 'LobbyGui.TopBar.PlayerProfile', depth: 2, name: 'PlayerProfile', className: 'Frame', asset: 'icon_vip.png', purpose: 'Avatar frame, player name, level, XP bar, and VIP crest.' },
  { path: 'LobbyGui.TopBar.CurrencyBar', depth: 2, name: 'CurrencyBar', className: 'Frame', asset: 'icon_gem.png / icon_coin.png', purpose: 'Gems & Coins pills with plus purchase triggers.' },
  { path: 'LobbyGui.TopBar.UtilityButtons', depth: 2, name: 'UtilityButtons', className: 'Frame', asset: 'icon_mail / friends / settings.png', purpose: 'Mail, Friends, Settings icons with notification dots.' },
  { path: 'LobbyGui.LeftNavigation', depth: 1, name: 'LeftNavigation', className: 'Frame', purpose: 'Vertical primary navigation rail on the left edge.' },
  { path: 'LobbyGui.LeftNavigation.LobbyButton', depth: 2, name: 'LobbyButton', className: 'ImageButton', asset: 'icon_home.png', purpose: 'Active Lobby tab (amber-gold selected pill).' },
  { path: 'LobbyGui.LeftNavigation.HeroesButton', depth: 2, name: 'HeroesButton', className: 'ImageButton', asset: 'icon_heroes.png', purpose: 'Opens Aeris & Heroes roster.' },
  { path: 'LobbyGui.LeftNavigation.InventoryButton', depth: 2, name: 'InventoryButton', className: 'ImageButton', asset: 'icon_inventory.png', purpose: 'Opens weapons, artifacts & skins inventory.' },
  { path: 'LobbyGui.LeftNavigation.QuestsButton', depth: 2, name: 'QuestsButton', className: 'ImageButton', asset: 'icon_quests.png', purpose: 'Daily/weekly missions tracker.' },
  { path: 'LobbyGui.LeftNavigation.BattlePassButton', depth: 2, name: 'BattlePassButton', className: 'ImageButton', asset: 'icon_battlepass.png', purpose: 'Seasonal progression track.' },
  { path: 'LobbyGui.LeftNavigation.EventsButton', depth: 2, name: 'EventsButton', className: 'ImageButton', asset: 'icon_events.png', purpose: 'Limited-time event schedule.' },
  { path: 'LobbyGui.MainContent', depth: 1, name: 'MainContent', className: 'Frame', purpose: 'Right-hand primary lobby focal area.' },
  { path: 'LobbyGui.MainContent.GameLogo', depth: 2, name: 'GameLogo', className: 'ImageLabel', asset: 'game_logo.png', purpose: 'Elemental Arena crest & gold display wordmark.' },
  { path: 'LobbyGui.MainContent.FeaturedHeroBanner', depth: 2, name: 'FeaturedHeroBanner', className: 'ImageButton', asset: 'banner_newhero_frame.png', purpose: 'Rotating New Hero / Event showcase with dots.' },
  { path: 'LobbyGui.MainContent.FeatureButtons', depth: 2, name: 'FeatureButtons', className: 'Frame', asset: 'btn_events / shop / gacha / rewards.png', purpose: 'Quick-access square-rounded purple feature tiles.' },
  { path: 'LobbyGui.MainContent.BattlePanel', depth: 2, name: 'BattlePanel', className: 'Frame', purpose: 'Matchmaking entry cluster.' },
  { path: 'LobbyGui.MainContent.BattlePanel.StartBattleButton', depth: 3, name: 'StartBattleButton', className: 'ImageButton', asset: 'btn_start_battle.png', purpose: 'Hero CTA with Default, Hover, Pressed, Disabled states.' },
  { path: 'LobbyGui.MainContent.BattlePanel.GameModeButtons', depth: 3, name: 'GameModeButtons', className: 'Frame', asset: 'btn_quickmatch / ranked / custom.png', purpose: 'Horizontal trio of matchmaking mode selectors.' },
  { path: 'LobbyGui.WorldChat', depth: 1, name: 'WorldChat', className: 'Frame', asset: 'icon_chat.png / tag_world.png', purpose: 'Bottom global chat ticker & expand trigger.' },
];

export function generateLobbyGuiBuilderLua(): string {
  return `-- ServerScriptService / Command Bar: LobbyGuiBuilder.lua
-- Builds the exact StarterGui.LobbyGui hierarchy for Elemental Arena

local StarterGui = game:GetService("StarterGui")

local existing = StarterGui:FindFirstChild("LobbyGui")
if existing then existing:Destroy() end

local function make(className: string, name: string, parent: Instance, props: {[string]: any}?): Instance
\tlocal inst = Instance.new(className)
\tinst.Name = name
\tif props then
\t\tfor k, v in pairs(props) do
\t\t\t(inst :: any)[k] = v
\t\tend
\tend
\tinst.Parent = parent
\treturn inst
end

local gui = make("ScreenGui", "LobbyGui", StarterGui, {
\tResetOnSpawn = false,
\tIgnoreGuiInset = true,
\tZIndexBehavior = Enum.ZIndexBehavior.Sibling,
})

-- Background
local bg = make("Frame", "Background", gui, {
\tSize = UDim2.fromScale(1, 1),
\tBackgroundColor3 = Color3.fromRGB(14, 7, 33),
\tBorderSizePixel = 0,
\tZIndex = 1,
})
make("ImageLabel", "BackgroundImage", bg, {
\tSize = UDim2.fromScale(1, 1),
\tBackgroundTransparency = 1,
\tImage = "rbxassetid://0", -- bg_lobby.png
\tScaleType = Enum.ScaleType.Crop,
})
make("ImageLabel", "CharacterArtwork", bg, {
\tPosition = UDim2.fromScale(0.08, 0.04),
\tSize = UDim2.fromScale(0.42, 0.96),
\tBackgroundTransparency = 1,
\tImage = "rbxassetid://0", -- Hero cutout PNG
\tScaleType = Enum.ScaleType.Fit,
})
make("ImageLabel", "WaveOverlay", bg, {
\tAnchorPoint = Vector2.new(0.5, 1),
\tPosition = UDim2.fromScale(0.5, 1),
\tSize = UDim2.fromScale(1, 0.28),
\tBackgroundTransparency = 1,
\tImage = "rbxassetid://0", -- wave_overlay.png
\tScaleType = Enum.ScaleType.Slice,
\tZIndex = 2,
})

-- TopBar
local topBar = make("Frame", "TopBar", gui, {
\tSize = UDim2.new(1, 0, 0, 76),
\tBackgroundTransparency = 1,
\tZIndex = 5,
})
make("Frame", "PlayerProfile", topBar, {
\tPosition = UDim2.fromOffset(20, 14),
\tSize = UDim2.fromOffset(280, 56),
\tBackgroundTransparency = 1,
})
local currencyBar = make("Frame", "CurrencyBar", topBar, {
\tAnchorPoint = Vector2.new(1, 0.5),
\tPosition = UDim2.new(1, -180, 0.5, 2),
\tSize = UDim2.fromOffset(360, 44),
\tBackgroundTransparency = 1,
})
make("UIListLayout", "Layout", currencyBar, {
\tFillDirection = Enum.FillDirection.Horizontal,
\tHorizontalAlignment = Enum.HorizontalAlignment.Right,
\tPadding = UDim.new(0, 12),
})
local utilBtns = make("Frame", "UtilityButtons", topBar, {
\tAnchorPoint = Vector2.new(1, 0.5),
\tPosition = UDim2.new(1, -24, 0.5, 2),
\tSize = UDim2.fromOffset(140, 44),
\tBackgroundTransparency = 1,
})
make("UIListLayout", "Layout", utilBtns, {
\tFillDirection = Enum.FillDirection.Horizontal,
\tHorizontalAlignment = Enum.HorizontalAlignment.Right,
\tPadding = UDim.new(0, 10),
})

-- LeftNavigation
local leftNav = make("Frame", "LeftNavigation", gui, {
\tPosition = UDim2.fromOffset(20, 96),
\tSize = UDim2.fromOffset(172, 420),
\tBackgroundColor3 = Color3.fromRGB(22, 12, 44),
\tBackgroundTransparency = 0.28,
\tZIndex = 4,
})
make("UICorner", "Corner", leftNav, { CornerRadius = UDim.new(0, 18) })
make("UIStroke", "Stroke", leftNav, { Color = Color3.fromRGB(168, 85, 247), Transparency = 0.55, Thickness = 1.5 })
make("UIListLayout", "Layout", leftNav, {
\tPadding = UDim.new(0, 8),
\tHorizontalAlignment = Enum.HorizontalAlignment.Center,
})
make("UIPadding", "Padding", leftNav, {
\tPaddingTop = UDim.new(0, 12),
\tPaddingBottom = UDim.new(0, 12),
\tPaddingLeft = UDim.new(0, 10),
\tPaddingRight = UDim.new(0, 10),
})

local navNames = {
\t"LobbyButton",
\t"HeroesButton",
\t"InventoryButton",
\t"QuestsButton",
\t"BattlePassButton",
\t"EventsButton",
}
for i, btnName in ipairs(navNames) do
\tlocal btn = make("ImageButton", btnName, leftNav, {
\t\tSize = UDim2.new(1, 0, 0, 56),
\t\tBackgroundColor3 = i == 1 and Color3.fromRGB(245, 158, 11) or Color3.fromRGB(36, 20, 66),
\t\tBackgroundTransparency = i == 1 and 0.1 or 0.45,
\t\tImage = "",
\t\tAutoButtonColor = false,
\t})
\tmake("UICorner", "Corner", btn, { CornerRadius = UDim.new(0, 12) })
end

-- MainContent
local main = make("Frame", "MainContent", gui, {
\tAnchorPoint = Vector2.new(1, 0.5),
\tPosition = UDim2.new(1, -28, 0.52, 0),
\tSize = UDim2.fromScale(0.56, 0.72),
\tBackgroundTransparency = 1,
\tZIndex = 4,
})
make("ImageLabel", "GameLogo", main, {
\tSize = UDim2.fromScale(0.38, 0.34),
\tBackgroundTransparency = 1,
\tImage = "rbxassetid://0", -- game_logo.png
\tScaleType = Enum.ScaleType.Fit,
})
make("ImageButton", "FeaturedHeroBanner", main, {
\tAnchorPoint = Vector2.new(1, 0),
\tPosition = UDim2.fromScale(1, 0),
\tSize = UDim2.fromScale(0.60, 0.30),
\tBackgroundTransparency = 1,
\tImage = "rbxassetid://0", -- banner_newhero_frame.png
\tScaleType = Enum.ScaleType.Fit,
})
local featureBtns = make("Frame", "FeatureButtons", main, {
\tPosition = UDim2.fromScale(0, 0.34),
\tSize = UDim2.fromScale(1, 0.22),
\tBackgroundTransparency = 1,
})
make("UIListLayout", "Layout", featureBtns, {
\tFillDirection = Enum.FillDirection.Horizontal,
\tHorizontalAlignment = Enum.HorizontalAlignment.Right,
\tPadding = UDim.new(0, 12),
})

local battlePanel = make("Frame", "BattlePanel", main, {
\tAnchorPoint = Vector2.new(0, 1),
\tPosition = UDim2.fromScale(0, 1),
\tSize = UDim2.fromScale(1, 0.42),
\tBackgroundTransparency = 1,
})
make("ImageButton", "StartBattleButton", battlePanel, {
\tSize = UDim2.fromScale(1, 0.52),
\tBackgroundTransparency = 1,
\tImage = "rbxassetid://0", -- btn_start_battle.png
\tHoverImage = "rbxassetid://0", -- btn_start_battle_hover.png
\tPressedImage = "rbxassetid://0", -- btn_start_battle_pressed.png
\tScaleType = Enum.ScaleType.Fit,
})
local modes = make("Frame", "GameModeButtons", battlePanel, {
\tAnchorPoint = Vector2.new(0, 1),
\tPosition = UDim2.fromScale(0, 1),
\tSize = UDim2.fromScale(1, 0.44),
\tBackgroundTransparency = 1,
})
make("UIListLayout", "Layout", modes, {
\tFillDirection = Enum.FillDirection.Horizontal,
\tHorizontalAlignment = Enum.HorizontalAlignment.Center,
\tPadding = UDim.new(0, 12),
})

-- WorldChat
local chat = make("Frame", "WorldChat", gui, {
\tAnchorPoint = Vector2.new(0, 1),
\tPosition = UDim2.new(0, 20, 1, -20),
\tSize = UDim2.fromOffset(360, 46),
\tBackgroundColor3 = Color3.fromRGB(22, 12, 44),
\tBackgroundTransparency = 0.25,
\tZIndex = 5,
})
make("UICorner", "Corner", chat, { CornerRadius = UDim.new(0, 23) })
make("UIStroke", "Stroke", chat, { Color = Color3.fromRGB(192, 132, 252), Transparency = 0.55, Thickness = 1.5 })

print("[Elemental Arena] LobbyGui hierarchy built successfully.")
`;
}

export function generateLobbyGuiControllerLua(): string {
  return `-- StarterGui/LobbyGui/LobbyGuiController.client.lua
-- Wires smooth hover/press tweens and LeftNavigation active states

local TweenService = game:GetService("TweenService")
local gui = script.Parent :: ScreenGui
local leftNav = gui:WaitForChild("LeftNavigation") :: Frame
local battlePanel = gui:WaitForChild("MainContent"):WaitForChild("BattlePanel") :: Frame
local startBtn = battlePanel:WaitForChild("StartBattleButton") :: ImageButton

local function attachScale(btn: GuiButton, hoverScale: number)
\tlocal uiScale = btn:FindFirstChildOfClass("UIScale") or Instance.new("UIScale", btn)
\tbtn.MouseEnter:Connect(function()
\t\tTweenService:Create(uiScale, TweenInfo.new(0.14, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Scale = hoverScale }):Play()
\tend)
\tbtn.MouseLeave:Connect(function()
\t\tTweenService:Create(uiScale, TweenInfo.new(0.14, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Scale = 1.0 }):Play()
\tend)
\tbtn.MouseButton1Down:Connect(function()
\t\tTweenService:Create(uiScale, TweenInfo.new(0.08), { Scale = 0.96 }):Play()
\tend)
\tbtn.MouseButton1Up:Connect(function()
\t\tTweenService:Create(uiScale, TweenInfo.new(0.12), { Scale = hoverScale }):Play()
\tend)
end

attachScale(startBtn, 1.035)

local function setActiveNav(selected: GuiButton)
\tfor _, child in ipairs(leftNav:GetChildren()) do
\t\tif child:IsA("GuiButton") then
\t\t\tlocal isSelected = child == selected
\t\t\tTweenService:Create(child, TweenInfo.new(0.16), {
\t\t\t\tBackgroundColor3 = isSelected and Color3.fromRGB(245, 158, 11) or Color3.fromRGB(36, 20, 66),
\t\t\t\tBackgroundTransparency = isSelected and 0.1 or 0.45,
\t\t\t}):Play()
\t\tend
\tend
end

for _, child in ipairs(leftNav:GetChildren()) do
\tif child:IsA("GuiButton") then
\t\tchild.Activated:Connect(function()
\t\t\tsetActiveNav(child)
\t\tend)
\tend
end
`;
}

export async function exportLobbyKitZip(
  onProgress?: (label: string, percent: number) => void
): Promise<void> {
  const zip = new JSZip();
  const total = LOBBY_ASSET_MANIFEST.length;

  for (let i = 0; i < total; i++) {
    const asset = LOBBY_ASSET_MANIFEST[i];
    const folder = zip.folder(asset.folder);
    const svg = asset.render(`lby-zip-${asset.id}`);
    const blob = await svgToTransparentPngBlob(svg, asset.width, asset.height);
    folder?.file(asset.filename, blob);
    onProgress?.(`Rendering ${asset.filename} (${i + 1}/${total})`, Math.round(((i + 1) / total) * 86));
  }

  // Also bundle the HD mobile-clarity generated gem & coin PNGs + HD Start Battle button
  const topFolder = zip.folder('05_Top_Bar_Icons');
  for (const fname of ['icon_gem_hd.png', 'icon_coin_hd.png']) {
    try {
      const resp = await fetch(`${import.meta.env.BASE_URL}assets/lobby/${fname}`);
      if (resp.ok) {
        topFolder?.file(fname, await resp.blob());
      }
    } catch {
      // Skip silently if unavailable
    }
  }
  const mainBtnFolder = zip.folder('02_Main_Buttons');
  try {
    const resp = await fetch(`${import.meta.env.BASE_URL}assets/lobby/btn_start_battle_hd.png`);
    if (resp.ok) {
      mainBtnFolder?.file('btn_start_battle_hd.png', await resp.blob());
    }
  } catch {
    // Skip silently if unavailable
  }

  const luaFolder = zip.folder('08_Roblox_Luau');
  luaFolder?.file('LobbyGuiBuilder.lua', generateLobbyGuiBuilderLua());
  luaFolder?.file('LobbyGuiController.client.lua', generateLobbyGuiControllerLua());

  zip.file(
    'README.txt',
    `ELEMENTAL ARENA — STARTERGUI.LOBBYGUI ASSET KIT
All icons, logos, buttons, and wave overlays are genuine transparent RGBA PNGs.

MATCHING ROBLOX HIERARCHY:
StarterGui
└── LobbyGui (ScreenGui)
    ├── Background (BackgroundImage, CharacterArtwork, WaveOverlay)
    ├── TopBar (PlayerProfile, CurrencyBar, UtilityButtons)
    ├── LeftNavigation (LobbyButton, HeroesButton, InventoryButton, QuestsButton, BattlePassButton, EventsButton)
    ├── MainContent (GameLogo, FeaturedHeroBanner, FeatureButtons, BattlePanel [StartBattleButton, GameModeButtons])
    └── WorldChat

Run 08_Roblox_Luau/LobbyGuiBuilder.lua in Roblox Studio Command Bar to spawn the exact hierarchy, then upload each PNG and paste its rbxassetid:// ID.
`
  );

  onProgress?.('Compressing LobbyGui ZIP...', 96);
  const content = await zip.generateAsync({ type: 'blob' });
  triggerDownload(content, 'elemental-arena-lobbygui-kit.zip');
  onProgress?.('LobbyGui ZIP downloaded', 100);
}
