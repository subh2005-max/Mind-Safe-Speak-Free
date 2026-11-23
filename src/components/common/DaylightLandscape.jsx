import React from 'react';

/**
 * Daylight Outdoor Landscape Component
 * Inspired by the lush countryside reference image:
 * - Bright azure sky with warm sunlight glow
 * - Soft, fluffy white cumulus clouds
 * - Layered rolling green hills and distant atmospheric peaks
 * - Lush green meadow with gentle slopes, tree groves, and tiny wildflowers
 */
export default function DaylightLandscape({ className = '' }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none transition-opacity duration-700 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Sky Gradient (Bright blue to soft horizon) */}
          <linearGradient id="daySkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="25%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#7DD3FC" />
            <stop offset="75%" stopColor="#BAE6FD" />
            <stop offset="90%" stopColor="#E0F2FE" />
          </linearGradient>

          {/* Warm Sun Glow */}
          <radialGradient id="sunGlow" cx="20%" cy="15%" r="45%">
            <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#FEF08A" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          {/* Distant Atmospheric Mountains */}
          <linearGradient id="farMountainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="50%" stopColor="#A7F3D0" />
            <stop offset="100%" stopColor="#86EFAC" />
          </linearGradient>

          {/* Distant Rolling Hills */}
          <linearGradient id="farHillsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>

          {/* Midground Rolling Hills */}
          <linearGradient id="midHillsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>

          {/* Near Rolling Hills (Deep green slopes) */}
          <linearGradient id="nearHillsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="60%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>

          {/* Foreground Lush Meadow */}
          <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="25%" stopColor="#4ADE80" />
            <stop offset="70%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>

          {/* Sunlit Center Field Sheen */}
          <radialGradient id="meadowSunlight" cx="50%" cy="65%" r="50%">
            <stop offset="0%" stopColor="#BBF7D0" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#4ADE80" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
          </radialGradient>

          {/* Fluffy Cloud Shading */}
          <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          {/* Tree Canopy Gradient */}
          <linearGradient id="treeGreen1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
          <linearGradient id="treeGreen2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
          <linearGradient id="treeTrunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
        </defs>

        {/* 1. SKY */}
        <rect width="1440" height="900" fill="url(#daySkyGrad)" />
        <rect width="1440" height="900" fill="url(#sunGlow)" />

        {/* 2. CLOUDS (Layered, puffy cumulus) */}
        {/* Cloud Group 1 (Top Left) */}
        <g className="animate-float" style={{ animationDuration: '14s' }} opacity="0.95">
          <ellipse cx="140" cy="180" rx="90" ry="40" fill="url(#cloudGrad)" />
          <ellipse cx="220" cy="160" rx="80" ry="46" fill="#FFFFFF" />
          <ellipse cx="280" cy="175" rx="70" ry="38" fill="url(#cloudGrad)" />
          <ellipse cx="90" cy="190" rx="60" ry="28" fill="#F1F5F9" />
          <path d="M50 205 Q200 215 350 205 Z" fill="#E2E8F0" opacity="0.6" />
        </g>

        {/* Cloud Group 2 (Top Center-Right) */}
        <g className="animate-float" style={{ animationDuration: '18s', animationDelay: '3s' }} opacity="0.92">
          <ellipse cx="880" cy="140" rx="75" ry="32" fill="url(#cloudGrad)" />
          <ellipse cx="940" cy="125" rx="65" ry="38" fill="#FFFFFF" />
          <ellipse cx="990" cy="138" rx="55" ry="30" fill="url(#cloudGrad)" />
          <ellipse cx="1030" cy="148" rx="40" ry="22" fill="#F1F5F9" />
        </g>

        {/* Cloud Group 3 (High Wispy Clouds) */}
        <ellipse cx="580" cy="270" rx="45" ry="18" fill="#FFFFFF" opacity="0.85" />
        <ellipse cx="610" cy="265" rx="35" ry="15" fill="#FFFFFF" opacity="0.9" />
        <ellipse cx="1020" cy="300" rx="65" ry="16" fill="#FFFFFF" opacity="0.75" />
        <ellipse cx="1070" cy="296" rx="40" ry="13" fill="#FFFFFF" opacity="0.8" />

        {/* 3. DISTANT ATMOSPHERIC PEAKS */}
        <path
          d="M0 450 L30 420 L70 440 L120 395 L170 435 L220 410 L260 445 L320 405 L380 450 Z"
          fill="url(#farMountainGrad)"
          opacity="0.55"
        />
        <path
          d="M480 460 L540 430 L600 455 L650 425 L710 460 Z"
          fill="url(#farMountainGrad)"
          opacity="0.45"
        />

        {/* 4. LAYER 1: FAR ROLLING GREEN HILLS */}
        <path
          d="M0 470 C240 420 420 490 680 460 C940 430 1180 480 1440 430 L1440 900 L0 900 Z"
          fill="url(#farHillsGrad)"
          opacity="0.7"
        />

        {/* Small Miniature Trees on Far Ridge */}
        <g fill="#16A34A" opacity="0.65">
          <circle cx="360" cy="455" r="7" />
          <circle cx="380" cy="458" r="9" />
          <circle cx="490" cy="460" r="8" />
          <circle cx="510" cy="463" r="11" />
          <circle cx="780" cy="455" r="9" />
          <circle cx="800" cy="453" r="8" />
          <circle cx="940" cy="458" r="7" />
        </g>

        {/* 5. LAYER 2: MIDGROUND ROLLING HILLS */}
        {/* Left Sweeping Hill Slope */}
        <path
          d="M0 440 C220 450 360 520 560 540 C760 560 880 500 1140 510 C1300 520 1390 490 1440 480 L1440 900 L0 900 Z"
          fill="url(#midHillsGrad)"
        />

        {/* Distant Midground Trees */}
        <g>
          {/* Small trees in middle saddle */}
          <rect x="738" y="530" width="4" height="12" fill="url(#treeTrunk)" />
          <circle cx="740" cy="524" r="16" fill="url(#treeGreen2)" />
          <circle cx="745" cy="520" r="14" fill="url(#treeGreen1)" />

          <rect x="528" y="535" width="4" height="10" fill="url(#treeTrunk)" />
          <circle cx="530" cy="528" r="14" fill="url(#treeGreen2)" />
        </g>

        {/* 6. LAYER 3: NEAR ROLLING GREEN SLOPES */}
        {/* High Hill on the Right (from reference image) */}
        <path
          d="M920 540 C1100 480 1280 440 1440 410 L1440 900 L900 900 Z"
          fill="url(#nearHillsGrad)"
          opacity="0.85"
        />

        {/* Large Rounded Tree on the Right Hill (from reference image) */}
        <g id="rightHillTree">
          {/* Tree Shadow */}
          <ellipse cx="1180" cy="580" rx="80" ry="14" fill="#14532D" opacity="0.3" />
          {/* Trunk */}
          <rect x="1165" y="525" width="16" height="55" rx="3" fill="url(#treeTrunk)" />
          {/* Fluffy Green Canopy matching the reference image */}
          <ellipse cx="1175" cy="510" rx="95" ry="46" fill="url(#treeGreen2)" />
          <ellipse cx="1140" cy="495" rx="65" ry="38" fill="url(#treeGreen1)" />
          <ellipse cx="1210" cy="495" rx="70" ry="40" fill="url(#treeGreen1)" />
          <ellipse cx="1175" cy="480" rx="55" ry="32" fill="#86EFAC" opacity="0.45" />
        </g>

        {/* Left Slope Hill (from reference image) */}
        <path
          d="M0 420 C180 480 340 560 520 590 L520 900 L0 900 Z"
          fill="url(#nearHillsGrad)"
          opacity="0.8"
        />

        {/* Large Rounded Tree on the Left Slope (from reference image) */}
        <g id="leftHillTree">
          {/* Tree Shadow */}
          <ellipse cx="240" cy="625" rx="65" ry="12" fill="#14532D" opacity="0.3" />
          {/* Trunk */}
          <rect x="233" y="580" width="14" height="45" rx="3" fill="url(#treeTrunk)" />
          {/* Fluffy Green Canopy */}
          <ellipse cx="240" cy="565" rx="75" ry="40" fill="url(#treeGreen2)" />
          <ellipse cx="215" cy="550" rx="50" ry="32" fill="url(#treeGreen1)" />
          <ellipse cx="265" cy="550" rx="55" ry="34" fill="url(#treeGreen1)" />
          <ellipse cx="240" cy="535" rx="45" ry="26" fill="#86EFAC" opacity="0.45" />
        </g>

        {/* Another Smaller Tree nearby */}
        <g id="leftSmallTree">
          <rect x="388" y="605" width="8" height="30" rx="2" fill="url(#treeTrunk)" />
          <ellipse cx="392" cy="595" rx="45" ry="26" fill="url(#treeGreen2)" />
          <ellipse cx="392" cy="585" rx="35" ry="20" fill="url(#treeGreen1)" />
        </g>

        {/* 7. FOREGROUND LUSH MEADOW / FIELD */}
        {/* Expansive curved grassy mound (Center Meadow) */}
        <path
          d="M-50 630 C280 580 720 560 1160 580 C1320 590 1460 620 1500 640 L1500 950 L-50 950 Z"
          fill="url(#meadowGrad)"
        />
        {/* Warm Sunlight Sheen on Field Center */}
        <rect x="0" y="560" width="1440" height="340" fill="url(#meadowSunlight)" />

        {/* 8. WILDFLOWERS & GRASS DETAILS (matching reference image) */}
        {/* White daisy dots scattered on meadow */}
        <g fill="#FFFFFF" opacity="0.9">
          {/* Flower clusters */}
          <circle cx="120" cy="810" r="3" />
          <circle cx="126" cy="808" r="2.5" />
          <circle cx="123" cy="815" r="2.5" />

          <circle cx="280" cy="760" r="3" />
          <circle cx="288" cy="764" r="2.5" />

          <circle cx="450" cy="820" r="3.5" />
          <circle cx="457" cy="818" r="3" />

          <circle cx="680" cy="790" r="3" />
          <circle cx="686" cy="795" r="2.5" />

          <circle cx="890" cy="780" r="3" />
          <circle cx="896" cy="776" r="2.5" />

          <circle cx="1080" cy="800" r="3.5" />
          <circle cx="1088" cy="805" r="2.5" />

          <circle cx="1280" cy="830" r="3" />
          <circle cx="1287" cy="826" r="2.5" />
          <circle cx="1284" cy="835" r="2" />

          <circle cx="1380" cy="790" r="3.5" />
        </g>

        {/* Yellow flower centers */}
        <g fill="#FBBF24">
          <circle cx="123" cy="811" r="1.5" />
          <circle cx="284" cy="762" r="1.5" />
          <circle cx="453" cy="819" r="1.8" />
          <circle cx="683" cy="792" r="1.5" />
          <circle cx="893" cy="778" r="1.5" />
          <circle cx="1084" cy="802" r="1.8" />
          <circle cx="1284" cy="830" r="1.5" />
        </g>

        {/* Foreground Grass Blade Tufts along bottom */}
        <g stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" opacity="0.6">
          <path d="M40 890 Q45 860 38 840" />
          <path d="M45 890 Q54 855 58 835" />
          <path d="M52 890 Q62 865 70 850" />

          <path d="M220 895 Q215 860 210 840" />
          <path d="M225 895 Q230 855 235 835" />

          <path d="M540 895 Q548 865 555 845" />
          <path d="M548 895 Q560 860 570 840" />

          <path d="M960 895 Q952 860 945 840" />
          <path d="M968 895 Q978 855 985 835" />

          <path d="M1360 895 Q1352 865 1345 845" />
          <path d="M1368 895 Q1375 860 1385 835" />
          <path d="M1375 895 Q1390 865 1400 850" />
        </g>
      </svg>
    </div>
  );
}
