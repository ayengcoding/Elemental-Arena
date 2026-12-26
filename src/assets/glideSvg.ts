export type GlideVariant = 'start' | 'descend';
export type GlideStyle = 'minimal' | 'arcane';

export interface GlideSvgOptions {
  variant: GlideVariant;
  uid: string;
  style?: GlideStyle;
  iconOnly?: boolean;
}

/**
 * Crisp soaring winged figure silhouette matching the user's reference
 * (layered feathered wings, flowing sash, tilted glide posture).
 */
function wingedFigurePath(tx = 0, ty = 0, scale = 1): string {
  return `<g transform="translate(${tx} ${ty}) scale(${scale})">
    <!-- Left outstretched layered wing (trailing high) -->
    <path d="
      M 116 112
      C 98 114 82 106 66 86
      C 76 94 86 98 96 100
      C 76 98 58 88 46 70
      C 60 80 76 88 94 92
      C 78 86 64 74 58 58
      C 74 72 90 82 108 88
      C 116 91 122 98 124 106
      Z
    " />
    <!-- Left primary feather sweep (top dramatic arc) -->
    <path d="
      M 122 107
      C 104 94 78 82 54 62
      C 60 72 68 80 78 86
      C 64 82 52 76 42 66
      C 50 78 62 88 76 94
      C 64 92 54 88 46 82
      C 56 94 70 102 86 105
      C 76 106 68 106 62 104
      C 74 114 90 116 108 112
      C 115 110 120 109 122 107
      Z
    " />
    <!-- Right forward outstretched layered wing -->
    <path d="
      M 136 108
      C 156 106 178 96 198 78
      C 192 90 182 98 170 104
      C 180 102 188 98 194 94
      C 186 106 174 112 160 115
      C 168 115 174 114 179 112
      C 170 121 158 124 144 122
      C 138 121 134 116 136 108
      Z
    " />
    <!-- Flowing wind sash trailing behind waist -->
    <path d="
      M 114 124
      C 98 126 86 138 72 140
      C 66 141 60 139 56 136
      C 62 144 72 147 82 144
      C 94 140 104 132 117 129
      Z
    " />
    <!-- Head & bobbed hair silhouette -->
    <path d="
      M 138 82
      C 145 82 150 88 149 95
      C 148 101 142 104 136 103
      C 131 102 128 97 129 91
      C 129.8 86 133.5 82 138 82
      Z
    " />
    <path d="
      M 134 85
      C 128 87 126 93 128 98
      C 131 97 134 95 136 92
      Z
    " />
    <!-- Neck, tilted torso & flared tunic dress -->
    <path d="
      M 134 102
      L 140 104
      C 139 112 136 122 136 130
      C 137 139 138 148 134 156
      C 126 151 118 145 108 140
      C 113 132 118 123 124 115
      C 127 110 131 105 134 102
      Z
    " />
    <!-- Upper trailing leg -->
    <path d="
      M 111 140
      C 101 148 90 156 78 164
      C 74 166 72 170 76 171
      C 81 171 86 168 92 162
      C 102 154 110 148 117 142
      Z
    " />
    <!-- Lower extended leg -->
    <path d="
      M 122 146
      C 112 156 100 168 88 180
      C 83 185 81 190 85 191
      C 90 191 96 186 104 176
      C 114 165 122 156 129 149
      Z
    " />
    <!-- Subtle trailing arm silhouette connecting to wings -->
    <path d="
      M 127 108
      C 118 109 109 106 100 98
      C 102 95 106 94 110 97
      C 116 102 122 104 129 104
      Z
    " />
  </g>`;
}

/** Smooth 256×256 transparent SVG for Start Gliding and Stop Gliding / Descend HUD buttons */
export function buildGlideButtonSvgMarkup({
  variant,
  uid,
  style = 'minimal',
  iconOnly = false,
}: GlideSvgOptions): string {
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  const isDescend = variant === 'descend';
  const isArcane = style === 'arcane';

  const outerGlowDef = isDescend
    ? isArcane
      ? `<stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.72" />
         <stop offset="76%" stop-color="#7DD3FC" stop-opacity="0.48" />
         <stop offset="90%" stop-color="#C084FC" stop-opacity="0.22" />
         <stop offset="100%" stop-color="#C084FC" stop-opacity="0" />`
      : `<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62" />
         <stop offset="74%" stop-color="#FFFFFF" stop-opacity="0.42" />
         <stop offset="88%" stop-color="#E5E9F0" stop-opacity="0.18" />
         <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />`
    : isArcane
      ? `<stop offset="0%" stop-color="#A78BFA" stop-opacity="0.34" />
         <stop offset="78%" stop-color="#6366F1" stop-opacity="0.16" />
         <stop offset="100%" stop-color="#6366F1" stop-opacity="0" />`
      : `<stop offset="0%" stop-color="#CBD5E1" stop-opacity="0.20" />
         <stop offset="80%" stop-color="#94A3B8" stop-opacity="0.08" />
         <stop offset="100%" stop-color="#94A3B8" stop-opacity="0" />`;

  const bodyFillDef = isArcane
    ? isDescend
      ? `<stop offset="0%" stop-color="#312E81" stop-opacity="0.88" />
         <stop offset="56%" stop-color="#1E1B4B" stop-opacity="0.90" />
         <stop offset="88%" stop-color="#3B2F6B" stop-opacity="0.86" />
         <stop offset="100%" stop-color="#6D5DA8" stop-opacity="0.82" />`
      : `<stop offset="0%" stop-color="#27204E" stop-opacity="0.84" />
         <stop offset="62%" stop-color="#171333" stop-opacity="0.86" />
         <stop offset="100%" stop-color="#3B3166" stop-opacity="0.80" />`
    : isDescend
      ? `<stop offset="0%" stop-color="#343942" stop-opacity="0.86" />
         <stop offset="58%" stop-color="#1C2026" stop-opacity="0.90" />
         <stop offset="86%" stop-color="#3A404A" stop-opacity="0.84" />
         <stop offset="100%" stop-color="#8B94A3" stop-opacity="0.72" />`
      : `<stop offset="0%" stop-color="#3F444D" stop-opacity="0.80" />
         <stop offset="62%" stop-color="#2B2F37" stop-opacity="0.82" />
         <stop offset="100%" stop-color="#4B515C" stop-opacity="0.76" />`;

  const rimStroke = isDescend
    ? isArcane
      ? '#F0F9FF'
      : '#FFFFFF'
    : isArcane
      ? '#C4B5FD'
      : '#B7BDC8';

  const glyphColor = isArcane && isDescend ? '#F8FAFC' : '#FFFFFF';

  const iconContent = isDescend
    ? `
      <!-- Subtle vertical motion-trail shaft fading downward behind the arrow -->
      <rect x="122" y="139" width="12" height="39" rx="2" fill="url(#${safeUid}-shaft)" />
      <!-- Bold crisp downward arrow head -->
      <path d="M 106 173 L 150 173 L 128 201 Z" fill="${glyphColor}" stroke="${glyphColor}" stroke-width="1.5" stroke-linejoin="round" />
      <!-- Curved landing ripple ring beneath arrow tip -->
      <path d="M 96 196 C 90 206 105 215 128 215 C 151 215 166 206 160 196 C 161 203 148 209 128 209 C 108 209 95 203 96 196 Z" fill="${glyphColor}" />
      <!-- Soaring winged figure elevated neatly above arrow -->
      <g fill="${glyphColor}">
        ${wingedFigurePath(16, -8, 0.84)}
      </g>`
    : `
      <!-- Soaring winged figure centered gracefully in button -->
      <g fill="${glyphColor}">
        ${wingedFigurePath(6, 5, 0.96)}
      </g>`;

  const buttonBackdrop = iconOnly
    ? ''
    : `
      <!-- Soft outer glow reaching 0 alpha inside viewBox -->
      <circle cx="128" cy="128" r="${isDescend ? 120 : 112}" fill="url(#${safeUid}-glow)" />
      <!-- Frosted circular body -->
      <circle cx="128" cy="128" r="96" fill="url(#${safeUid}-body)" />
      <!-- Subtle recessed vignette inside rim -->
      <circle cx="128" cy="128" r="91" fill="none" stroke="${isDescend ? '#FFFFFF' : '#0B0D12'}" stroke-opacity="${isDescend ? '0.18' : '0.26'}" stroke-width="6" />
      <!-- Delicate top-left dome reflection -->
      <path d="M 52 118 A 78 78 0 0 1 138 48 A 82 82 0 0 0 58 124 Z" fill="#FFFFFF" opacity="${isDescend ? '0.18' : '0.14'}" />
      <!-- Crisp outer rim border -->
      ${
        isDescend
          ? `<circle cx="128" cy="128" r="97.5" fill="none" stroke="${rimStroke}" stroke-width="5.2" filter="url(#${safeUid}-rim-glow)" />
             <circle cx="128" cy="128" r="97.5" fill="none" stroke="#FFFFFF" stroke-width="3.2" />`
          : `<circle cx="128" cy="128" r="97" fill="none" stroke="${rimStroke}" stroke-opacity="0.72" stroke-width="3.8" />
             <circle cx="128" cy="128" r="94.8" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1" />`
      }`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256" fill="none">
  <defs>
    <radialGradient id="${safeUid}-glow" cx="50%" cy="50%" r="50%">
      ${outerGlowDef}
    </radialGradient>
    <radialGradient id="${safeUid}-body" cx="46%" cy="38%" r="66%">
      ${bodyFillDef}
    </radialGradient>
    <linearGradient id="${safeUid}-shaft" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.10" />
      <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.82" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="1" />
    </linearGradient>
    <filter id="${safeUid}-rim-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3.4" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="${safeUid}-glyph-shadow" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="2.2" flood-color="${isDescend ? '#FFFFFF' : '#000000'}" flood-opacity="${isDescend ? '0.28' : '0.45'}" />
    </filter>
  </defs>
  ${buttonBackdrop}
  <g filter="${iconOnly ? '' : `url(#${safeUid}-glyph-shadow)`}">
    ${iconContent}
  </g>
</svg>`;
}

export function generateGlideButtonControllerLua(): string {
  return `-- StarterGui/ActionHud/GlideButtonController.client.lua
-- Toggles Start Gliding <-> Stop Gliding / Descend on tap or Spacebar while airborne.

local ContextActionService = game:GetService("ContextActionService")
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")

local GLIDE_START_IMAGE = "rbxassetid://0"   -- btn_glide_start.png
local GLIDE_DESCEND_IMAGE = "rbxassetid://0" -- btn_glide_descend.png

local player = Players.LocalPlayer
local button = script.Parent :: ImageButton
local uiScale = button:FindFirstChildOfClass("UIScale") or Instance.new("UIScale", button)

local isGliding = false
local GLIDE_GRAVITY_FACTOR = 0.22
local GLIDE_MAX_FALL_SPEED = -10

local bodyVelocity: BodyVelocity? = nil

local function getHumanoidAndRoot(): (Humanoid?, BasePart?)
\tlocal char = player.Character
\tif not char then return nil, nil end
\treturn char:FindFirstChildOfClass("Humanoid"), char:FindFirstChild("HumanoidRootPart") :: BasePart?
end

local function updateVisual()
\tbutton.Image = isGliding and GLIDE_DESCEND_IMAGE or GLIDE_START_IMAGE
\tlocal targetScale = isGliding and 1.06 or 1.0
\tTweenService:Create(uiScale, TweenInfo.new(0.14, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), {
\t\tScale = targetScale,
\t}):Play()
end

local function stopGlide()
\tif not isGliding then return end
\tisGliding = false
\tif bodyVelocity then
\t\tbodyVelocity:Destroy()
\t\tbodyVelocity = nil
\tend
\tupdateVisual()
end

local function startGlide()
\tlocal humanoid, root = getHumanoidAndRoot()
\tif not humanoid or not root then return end
\tif humanoid.FloorMaterial ~= Enum.Material.Air then return end
\tif isGliding then return end

\tisGliding = true
\tbodyVelocity = Instance.new("BodyVelocity")
\tbodyVelocity.Name = "GlideSlowFall"
\tbodyVelocity.MaxForce = Vector3.new(0, math.huge, 0)
\tbodyVelocity.Velocity = Vector3.new(0, GLIDE_MAX_FALL_SPEED, 0)
\tbodyVelocity.P = 1250 * GLIDE_GRAVITY_FACTOR
\tbodyVelocity.Parent = root
\tupdateVisual()
end

local function toggleGlide()
\tif isGliding then
\t\tstopGlide()
\telse
\t\tstartGlide()
\tend
end

-- Press feedback
button.MouseButton1Down:Connect(function()
\tTweenService:Create(uiScale, TweenInfo.new(0.08), { Scale = 0.93 }):Play()
end)

button.Activated:Connect(function()
\ttoggleGlide()
end)

-- Stop gliding automatically on landing
local function bindCharacter(char: Model)
\tstopGlide()
\tlocal humanoid = char:WaitForChild("Humanoid") :: Humanoid
\thumanoid.StateChanged:Connect(function(_, newState)
\t\tif newState == Enum.HumanoidStateType.Landed
\t\t\tor newState == Enum.HumanoidStateType.Running
\t\t\tor newState == Enum.HumanoidStateType.Dead
\t\tthen
\t\t\tstopGlide()
\t\tend
\tend)
end

if player.Character then
\ttask.spawn(bindCharacter, player.Character)
end
player.CharacterAdded:Connect(bindCharacter)

-- Optional keyboard hotkey (G to toggle glide)
ContextActionService:BindAction("ToggleGlide", function(_, state)
\tif state == Enum.UserInputState.Begin then
\t\ttoggleGlide()
\tend
\treturn Enum.ContextActionResult.Pass
end, false, Enum.KeyCode.G)

updateVisual()
`;
}
