import { RARITIES, RARITY_ORDER, hexToRobloxColor3 } from '../data/rarityData';

export function generateRarityThemeLua(): string {
  const blocks = RARITY_ORDER.map((id) => {
    const r = RARITIES[id];
    return `\t${id} = {
\t\tName = "${r.name}",
\t\tRank = ${r.rank},
\t\tPrimary = ${hexToRobloxColor3(r.primaryHex)}, -- ${r.primaryName} (${r.primaryHex})
\t\tSecondary = ${hexToRobloxColor3(r.secondaryHex)}, -- ${r.secondaryName} (${r.secondaryHex})
\t\tAccent = ${hexToRobloxColor3(r.accentHex)},
\t\tGlow = ${hexToRobloxColor3(r.glowHex)},
\t\tText = ${hexToRobloxColor3(r.textHex)},
\t\tGlowIntensity = ${r.glowIntensity.toFixed(2)},
\t\tAnimateRing = ${id === 'elite' || id === 'legendary' || id === 'mythic' ? 'true' : 'false'},
\t\tAnimateLightSweep = ${id === 'legendary' || id === 'mythic' ? 'true' : 'false'},
\t\tRingSpeedSec = ${id === 'mythic' ? '11' : id === 'legendary' ? '16' : '22'},
\t\tAssets = {
\t\t\tOuterGlow = "rbxassetid://0", -- Replace with uploaded ${id}_outerGlow.png
\t\t\tFrame     = "rbxassetid://0", -- Replace with uploaded frame_${id}_empty.png
\t\t\tOrnaments = "rbxassetid://0", -- Replace with uploaded ${id}_ornaments.png
\t\t\tParticles = "rbxassetid://0", -- Replace with uploaded ${id}_particles.png
\t\t\tHover     = "rbxassetid://0", -- Replace with uploaded ${id}_hover.png
\t\t\tSelection = "rbxassetid://0", -- Replace with uploaded ${id}_selection.png
\t\t},
\t},`;
  }).join('\n\n');

  return `-- ReplicatedStorage/UI/RarityTheme.lua
-- Elemental Arena — Official 5-Tier Rarity Design System

export type RarityId = "default" | "elite" | "epic" | "legendary" | "mythic"

local RarityTheme = {}

RarityTheme.LayerZIndex = {
\tOuterGlow       = 1,
\tFrame           = 2,
\tArtwork         = 3,
\tOrnaments       = 4,
\tParticles       = 5,
\tHoverHighlight  = 6,
\tSelectionRing   = 7,
\tCooldownOverlay = 8,
\tStateGlyph      = 9,
}

RarityTheme.Tiers = {
${blocks}
}

function RarityTheme.Get(rarityId: RarityId)
\treturn RarityTheme.Tiers[rarityId] or RarityTheme.Tiers.default
end

return RarityTheme
`;
}

export function generateSkillSlotControllerLua(): string {
  return `-- StarterPlayerScripts/UI/SkillSlotController.lua
-- Applies layered transparent PNG assets + native Roblox UI states & tweens

local TweenService = game:GetService("TweenService")
local RunService = game:GetService("RunService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RarityTheme = require(ReplicatedStorage.UI.RarityTheme)

local SkillSlotController = {}

function SkillSlotController.Apply(slot: GuiButton, rarityId: string, glyphAssetId: string)
\tlocal tier = RarityTheme.Get(rarityId)
\tlocal z = RarityTheme.LayerZIndex

\tlocal function layer(name: string, zIndex: number, image: string): ImageLabel
\t\tlocal img = slot:FindFirstChild(name) :: ImageLabel
\t\tif img then
\t\t\timg.BackgroundTransparency = 1
\t\t\timg.Image = image
\t\t\timg.ZIndex = zIndex
\t\tend
\t\treturn img
\tend

\tlayer("OuterGlow", z.OuterGlow, tier.Assets.OuterGlow)
\tlayer("Frame",     z.Frame,     tier.Assets.Frame)
\tlayer("Artwork",   z.Artwork,   glyphAssetId)
\tlocal ornaments = layer("Ornaments", z.Ornaments, tier.Assets.Ornaments)
\tlocal particles = layer("Particles", z.Particles, tier.Assets.Particles)
\tlocal hover     = layer("Hover",     z.HoverHighlight, tier.Assets.Hover)
\tlocal selectImg = layer("Selection", z.SelectionRing, tier.Assets.Selection)

\tif hover then hover.ImageTransparency = 1 end
\tif selectImg then selectImg.ImageTransparency = 1 end

\t-- Hover scale + specular highlight (no baked hover PNG needed)
\tlocal uiScale = slot:FindFirstChildOfClass("UIScale") or Instance.new("UIScale", slot)
\tslot.MouseEnter:Connect(function()
\t\tTweenService:Create(uiScale, TweenInfo.new(0.16, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Scale = 1.06 }):Play()
\t\tif hover then
\t\t\tTweenService:Create(hover, TweenInfo.new(0.18), { ImageTransparency = 0.25 }):Play()
\t\tend
\tend)
\tslot.MouseLeave:Connect(function()
\t\tTweenService:Create(uiScale, TweenInfo.new(0.16, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Scale = 1.0 }):Play()
\t\tif hover then
\t\t\tTweenService:Create(hover, TweenInfo.new(0.18), { ImageTransparency = 1 }):Play()
\t\tend
\tend)

\t-- Continuous ornament rotation for Elite / Legendary / Mythic
\tif tier.AnimateRing and ornaments then
\t\tlocal speedDegPerSec = 360 / tier.RingSpeedSec
\t\tlocal conn
\t\tconn = RunService.RenderStepped:Connect(function(dt)
\t\t\tif not ornaments.Parent then conn:Disconnect() return end
\t\t\tornaments.Rotation = (ornaments.Rotation + speedDegPerSec * dt) % 360
\t\tend)
\tend

\t-- Gentle particle pulse on Epic+
\tif particles and tier.Rank >= 3 then
\t\tTweenService:Create(
\t\t\tparticles,
\t\t\tTweenInfo.new(2.2, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true),
\t\t\t{ ImageTransparency = 0.45 }
\t\t):Play()
\tend
end

-- Native cooldown overlay (never bake cooldown text into PNG)
function SkillSlotController.TriggerCooldown(slot: GuiButton, durationSec: number)
\tlocal overlay = slot:FindFirstChild("CooldownOverlay") :: Frame
\tlocal timerLabel = overlay and overlay:FindFirstChild("TimerLabel") :: TextLabel
\tif not overlay or not timerLabel then return end

\toverlay.Visible = true
\tlocal start = os.clock()
\ttask.spawn(function()
\t\twhile true do
\t\t\tlocal remaining = durationSec - (os.clock() - start)
\t\t\tif remaining <= 0 then break end
\t\t\ttimerLabel.Text = string.format("%.1f", remaining)
\t\t\toverlay.BackgroundTransparency = 0.35 + (1 - remaining / durationSec) * 0.45
\t\t\ttask.wait(0.05)
\t\tend
\t\toverlay.Visible = false
\t\ttimerLabel.Text = ""
\tend)
end

return SkillSlotController
`;
}
