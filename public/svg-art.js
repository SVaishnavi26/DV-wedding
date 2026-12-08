// Bespoke South Indian Temple & Traditional Wedding SVG Artworks

export function templeArchSVG() {
  return `
  <svg class="temple-arch-svg" viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#D4AF37" />
        <stop offset="50%" stop-color="#B08221" />
        <stop offset="100%" stop-color="#8A6112" />
      </linearGradient>
      <linearGradient id="jasmineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="100%" stop-color="#ECE0C2" />
      </linearGradient>
    </defs>

    <!-- Kalash / Gopuram Finial -->
    <g transform="translate(400, 28)">
      <path d="M0 -22 L4 -12 L-4 -12 Z" fill="url(#goldGrad)" />
      <ellipse cx="0" cy="-7" rx="7" ry="6" fill="url(#goldGrad)" />
      <path d="M-12 2 Q0 -6 12 2 L16 10 L-16 10 Z" fill="url(#goldGrad)" />
      <path d="M-28 16 Q0 2 28 16 Q16 22 0 18 Q-16 22 -28 16 Z" fill="url(#goldGrad)" opacity="0.92" />
    </g>

    <!-- Outer Cusped Temple Arch -->
    <path d="M40 292 L40 160 C40 116 85 92 130 82 C180 70 210 46 255 46 C305 46 345 28 400 28 C455 28 495 46 545 46 C590 46 620 70 670 82 C715 92 760 116 760 160 L760 292"
          stroke="url(#goldGrad)" stroke-width="3" fill="none" />
    <path d="M58 292 L58 167 C58 130 98 109 140 99 C188 87 218 65 260 65 C308 65 348 46 400 46 C452 46 492 65 540 65 C582 65 612 87 660 99 C702 109 742 130 742 167 L742 292"
          stroke="url(#goldGrad)" stroke-width="1.3" stroke-dasharray="6 4" fill="none" opacity="0.82" />

    <!-- Hanging Jasmine & Marigold Toranam Garlands -->
    <g opacity="0.96">
      <path d="M82 136 Q175 186 265 106" stroke="#6E8235" stroke-width="2" fill="none" />
      <circle cx="110" cy="148" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="132" cy="156" r="6" fill="#E89620" />
      <circle cx="156" cy="159" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="180" cy="156" r="6" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="204" cy="148" r="6" fill="#E89620" />
      <circle cx="228" cy="134" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="248" cy="120" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />

      <path d="M265 106 Q400 170 535 106" stroke="#6E8235" stroke-width="2" fill="none" />
      <circle cx="295" cy="122" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="322" cy="132" r="6" fill="#E89620" />
      <circle cx="350" cy="139" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="376" cy="143" r="5.5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="400" cy="145" r="7" fill="#C94A29" />
      <circle cx="424" cy="143" r="5.5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="450" cy="139" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="478" cy="132" r="6" fill="#E89620" />
      <circle cx="505" cy="122" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />

      <path d="M535 106 Q625 186 718 136" stroke="#6E8235" stroke-width="2" fill="none" />
      <circle cx="552" cy="120" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="572" cy="134" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="596" cy="148" r="6" fill="#E89620" />
      <circle cx="620" cy="156" r="6" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="644" cy="159" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="668" cy="156" r="6" fill="#E89620" />
      <circle cx="690" cy="148" r="5" fill="url(#jasmineGrad)" stroke="#D9CEB2" stroke-width="0.6" />

      <g stroke="#FFFFFF" stroke-width="3" stroke-linecap="round">
        <line x1="82" y1="138" x2="82" y2="196" stroke-dasharray="2 7" />
        <line x1="265" y1="108" x2="265" y2="148" stroke-dasharray="2 7" />
        <line x1="535" y1="108" x2="535" y2="148" stroke-dasharray="2 7" />
        <line x1="718" y1="138" x2="718" y2="196" stroke-dasharray="2 7" />
      </g>
      <circle cx="82" cy="203" r="5" fill="#E89620" />
      <circle cx="718" cy="203" r="5" fill="#E89620" />
      <circle cx="400" cy="161" r="5" fill="#FFFFFF" stroke="#D9CEB2" stroke-width="0.6" />
      <circle cx="400" cy="173" r="5" fill="#E89620" />
    </g>

    <!-- Temple Pillars -->
    <g stroke="url(#goldGrad)" stroke-width="1.8" fill="none" opacity="0.72">
      <rect x="30" y="165" width="20" height="127" rx="2" />
      <line x1="24" y1="165" x2="56" y2="165" stroke-width="2.5" />
      <line x1="24" y1="288" x2="56" y2="288" stroke-width="2.5" />
      <rect x="750" y="165" width="20" height="127" rx="2" />
      <line x1="744" y1="165" x2="776" y2="165" stroke-width="2.5" />
      <line x1="744" y1="288" x2="776" y2="288" stroke-width="2.5" />
    </g>
  </svg>`;
}

export function brassLampSVG(side = 'left') {
  return `
  <svg class="brass-lamp-svg lamp-${side}" viewBox="0 0 110 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="brass-${side}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#8C6214" />
        <stop offset="40%" stop-color="#E7C262" />
        <stop offset="70%" stop-color="#C0902B" />
        <stop offset="100%" stop-color="#7A5310" />
      </linearGradient>
      <radialGradient id="flameGlow-${side}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFE680" stop-opacity="0.85" />
        <stop offset="50%" stop-color="#FFA726" stop-opacity="0.38" />
        <stop offset="100%" stop-color="#FF7A00" stop-opacity="0" />
      </radialGradient>
    </defs>

    <circle class="lamp-glow" cx="55" cy="40" r="32" fill="url(#flameGlow-${side})" />
    <path class="lamp-flame" d="M55 18 C61 28 62 37 55 41 C48 37 49 28 55 18 Z" fill="#FF9800" />
    <path class="lamp-flame" d="M55 24 C58 30 58 36 55 39 C52 36 52 30 55 24 Z" fill="#FFF3B0" />
    <path class="lamp-flame-side" d="M29 44 C33 50 33 56 29 58 C25 56 25 50 29 44 Z" fill="#FFA726" />
    <path class="lamp-flame-side" d="M81 44 C85 50 85 56 81 58 C77 56 77 50 81 44 Z" fill="#FFA726" />

    <path d="M55 34 L59 42 L51 42 Z" fill="url(#brass-${side})" />
    <circle cx="55" cy="46" r="4.5" fill="url(#brass-${side})" />

    <path d="M24 58 Q55 72 86 58 L78 70 Q55 78 32 70 Z" fill="url(#brass-${side})" />
    <ellipse cx="55" cy="58" rx="28" ry="4" fill="#9E6E1B" />

    <rect x="51" y="72" width="8" height="92" rx="3" fill="url(#brass-${side})" />
    <ellipse cx="55" cy="88" rx="11" ry="4.5" fill="url(#brass-${side})" />
    <ellipse cx="55" cy="116" rx="9" ry="4" fill="url(#brass-${side})" />
    <ellipse cx="55" cy="144" rx="12" ry="5" fill="url(#brass-${side})" />

    <path d="M36 164 L74 164 L82 178 L28 178 Z" fill="url(#brass-${side})" />
    <path d="M24 178 L86 178 L92 192 L18 192 Z" fill="url(#brass-${side})" />
    <rect x="14" y="192" width="82" height="7" rx="3" fill="#8C6214" />
  </svg>`;
}

export function omVinayagarSVG() {
  const om = `
    <div class="om-badge" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="28" fill="#FFFDFB" stroke="#D4A656" stroke-width="1.6" />
        <text x="32" y="42" text-anchor="middle" fill="#B5445A" font-family="Georgia, serif" font-size="28" font-weight="bold">ॐ</text>
      </svg>
    </div>`;

  return `
  <div class="sacred-emblem-row" aria-label="Sacred Om and Lord Vinayagar calligraphic logo">
    ${om}
    <div class="vinayagar-badge" aria-hidden="true">
      <svg class="vinayagar-svg" viewBox="0 0 180 215" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vinBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#D16075" />
            <stop offset="55%" stop-color="#B5445A" />
            <stop offset="100%" stop-color="#872B3E" />
          </linearGradient>
          <linearGradient id="vinGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#F8E4AE" />
            <stop offset="50%" stop-color="#D9A84E" />
            <stop offset="100%" stop-color="#B38028" />
          </linearGradient>
        </defs>

        <!-- Tiered Crown (Makuta) -->
        <path d="M98 10 C102 15 103 22 97 25 C92 22 94 15 98 10 Z" fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.4" />
        <path d="M84 31 Q97 23 110 31 Q97 28 84 31 Z" fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.2" />
        <path d="M77 39 Q97 29 117 39 Q97 35 77 39 Z" fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.2" />
        <path d="M70 48 Q97 36 124 48 Q97 43 70 48 Z" fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.2" />

        <!-- Right Flowing Ear -->
        <path d="M107 95 C116 74 134 65 148 69 C136 86 134 114 128 128 C122 140 109 144 100 140 C114 137 121 124 121 108 C121 94 114 90 107 95 Z"
              fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.6" stroke-linejoin="round" />
        <path d="M113 92 C121 79 131 74 140 74" stroke="url(#vinGold)" stroke-width="1.2" stroke-dasharray="1 4.5" stroke-linecap="round" />

        <!-- Main Calligraphic Head & Coiled Trunk -->
        <path d="M108 98
                 C108 66 86 52 65 62
                 C44 72 34 100 42 126
                 C48 144 65 157 78 171
                 C88 182 86 196 74 201
                 C62 205 51 196 54 185
                 C56 177 65 174 71 179
                 C75 182 74 188 70 190
                 C66 191 63 187 65 184
                 C60 185 60 192 66 194
                 C74 196 80 188 75 179
                 C69 169 57 166 50 175
                 C41 187 49 207 69 208
                 C90 209 101 190 93 171
                 C86 154 67 140 60 123
                 C53 105 58 81 74 73
                 C88 66 101 76 104 97 Z"
              fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.8" stroke-linejoin="round" />

        <!-- Dotted Gold Bead Line Along Forehead & Trunk -->
        <path d="M97 73 C82 61 60 66 50 86 C41 104 46 127 61 144 C73 158 87 171 86 187 C85 198 73 204 62 200"
              stroke="#F7DF8E" stroke-width="2" stroke-dasharray="0.5 6.5" stroke-linecap="round" fill="none" />

        <!-- Subtle Cheek Curve -->
        <path d="M103 102 C104 119 95 134 83 139" stroke="url(#vinGold)" stroke-width="1.6" stroke-linecap="round" fill="none" />

        <!-- Serene Stylized Eye -->
        <path d="M74 96 C80 90 89 91 93 87" stroke="url(#vinGold)" stroke-width="2.1" stroke-linecap="round" fill="none" />
        <path d="M75 100 C80 104 87 103 91 98 C87 95 80 95 75 100 Z" stroke="url(#vinGold)" stroke-width="1.5" fill="none" />
        <circle cx="83" cy="99" r="1.8" fill="url(#vinGold)" />

        <!-- Curved Tusks (Danta) -->
        <path d="M72 128 C61 141 47 151 34 159 C47 155 64 147 77 134 Z"
              fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.3" stroke-linejoin="round" />
        <path d="M51 128 C41 134 32 141 26 149 C35 144 45 138 54 132 Z"
              fill="url(#vinBlue)" stroke="url(#vinGold)" stroke-width="1.2" stroke-linejoin="round" />
      </svg>
    </div>
    ${om}
  </div>`;
}

export function mahalVenueSVG() {
  return `
  <svg class="mahal-venue-svg" viewBox="0 0 420 290" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Aishwaryaa Mahal traditional South Indian wedding mandapam illustration">
    <defs>
      <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#5B1120" />
        <stop offset="55%" stop-color="#8B2134" />
        <stop offset="100%" stop-color="#D49A54" />
      </linearGradient>
      <linearGradient id="stoneCream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF9EB" />
        <stop offset="100%" stop-color="#EAD4AC" />
      </linearGradient>
      <linearGradient id="mahalGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7E199" />
        <stop offset="50%" stop-color="#D4A63A" />
        <stop offset="100%" stop-color="#966D18" />
      </linearGradient>
      <radialGradient id="hallWarmth" cx="50%" cy="62%" r="48%">
        <stop offset="0%" stop-color="#FFE79E" stop-opacity="0.95" />
        <stop offset="55%" stop-color="#F2B84B" stop-opacity="0.4" />
        <stop offset="100%" stop-color="#6E1423" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Evening Sky Backdrop -->
    <rect x="0" y="0" width="420" height="290" rx="14" fill="url(#skyGrad)" />
    <!-- Subtle Stars -->
    <circle cx="48" cy="36" r="1.4" fill="#FFF3C4" opacity="0.8" />
    <circle cx="105" cy="24" r="1.2" fill="#FFF3C4" opacity="0.7" />
    <circle cx="322" cy="28" r="1.5" fill="#FFF3C4" opacity="0.85" />
    <circle cx="376" cy="46" r="1.3" fill="#FFF3C4" opacity="0.7" />

    <!-- Gopuram / Mandapam Crown -->
    <path d="M168 58 L210 26 L252 58 Z" fill="url(#mahalGold)" stroke="#6E1423" stroke-width="1.5" />
    <circle cx="210" cy="20" r="4" fill="#FFF3C4" />
    <rect x="135" y="56" width="150" height="18" rx="3" fill="url(#stoneCream)" stroke="url(#mahalGold)" stroke-width="2" />

    <!-- Main Mahal Roof Cornice -->
    <rect x="34" y="74" width="352" height="16" rx="4" fill="url(#mahalGold)" />
    <rect x="44" y="90" width="332" height="156" fill="url(#stoneCream)" />

    <!-- Warm Illuminated Central Grand Hallway -->
    <path d="M126 246 L126 146 C126 112 294 112 294 146 L294 246 Z" fill="#4B0C17" stroke="url(#mahalGold)" stroke-width="3" />
    <ellipse cx="210" cy="188" rx="95" ry="68" fill="url(#hallWarmth)" />

    <!-- Grand Double Doors / Mandapam Interior -->
    <path d="M162 246 L162 168 C162 145 258 145 258 168 L258 246 Z" fill="#FBEAC7" opacity="0.92" />
    <line x1="210" y1="152" x2="210" y2="246" stroke="#8C5E14" stroke-width="1.6" />

    <!-- Four Traditional Carved Pillars -->
    <g fill="url(#stoneCream)" stroke="url(#mahalGold)" stroke-width="1.8">
      <rect x="58" y="96" width="22" height="150" rx="2" />
      <rect x="100" y="96" width="20" height="150" rx="2" />
      <rect x="300" y="96" width="20" height="150" rx="2" />
      <rect x="340" y="96" width="22" height="150" rx="2" />
    </g>

    <!-- Hanging Jasmine & Marigold Toranams Across Archway -->
    <path d="M58 104 Q134 142 210 104 Q286 142 362 104" stroke="#5A7D32" stroke-width="2.5" fill="none" />
    <g>
      <circle cx="90" cy="116" r="4.5" fill="#FFFFFF" />
      <circle cx="115" cy="122" r="5" fill="#F59E0B" />
      <circle cx="142" cy="123" r="4.5" fill="#FFFFFF" />
      <circle cx="168" cy="119" r="5" fill="#EA580C" />
      <circle cx="192" cy="112" r="4.5" fill="#FFFFFF" />
      <circle cx="210" cy="108" r="5.5" fill="#D94625" />
      <circle cx="228" cy="112" r="4.5" fill="#FFFFFF" />
      <circle cx="252" cy="119" r="5" fill="#EA580C" />
      <circle cx="278" cy="123" r="4.5" fill="#FFFFFF" />
      <circle cx="305" cy="122" r="5" fill="#F59E0B" />
      <circle cx="330" cy="116" r="4.5" fill="#FFFFFF" />
    </g>

    <!-- Pair of Glowing Brass Kuthuvilakku Lamps at Entrance -->
    <g>
      <rect x="137" y="216" width="8" height="28" rx="2" fill="url(#mahalGold)" />
      <ellipse cx="141" cy="215" rx="9" ry="3" fill="url(#mahalGold)" />
      <path d="M141 202 C145 208 145 213 141 215 C137 213 137 208 141 202 Z" fill="#FFE066" />
      <rect x="275" y="216" width="8" height="28" rx="2" fill="url(#mahalGold)" />
      <ellipse cx="279" cy="215" rx="9" ry="3" fill="url(#mahalGold)" />
      <path d="M279 202 C283 208 283 213 279 215 C275 213 275 208 279 202 Z" fill="#FFE066" />
    </g>

    <!-- Ceremonial Steps & Banana Leaf Pillars Accent -->
    <rect x="26" y="246" width="368" height="14" rx="3" fill="url(#mahalGold)" />
    <rect x="14" y="260" width="392" height="14" rx="3" fill="#7D192B" stroke="url(#mahalGold)" stroke-width="1.2" />
    <text x="210" y="271" text-anchor="middle" fill="#FFF3C4" font-family="Georgia, serif" font-size="9.5" letter-spacing="2">AISHWARYAA MAHAL · MADURAI</text>
  </svg>`;
}

export function kolamDividerSVG() {
  return `
  <svg class="kolam-divider-svg" viewBox="0 0 360 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="12" y1="18" x2="132" y2="18" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
    <line x1="228" y1="18" x2="348" y2="18" stroke="currentColor" stroke-width="1.2" opacity="0.55" />
    <circle cx="136" cy="18" r="2.5" fill="currentColor" opacity="0.7" />
    <circle cx="224" cy="18" r="2.5" fill="currentColor" opacity="0.7" />
    <path d="M180 5 C185 11 186 16 180 22 C174 16 175 11 180 5 Z" fill="currentColor" opacity="0.88" />
    <path d="M180 31 C185 25 186 20 180 14 C174 20 175 25 180 31 Z" fill="currentColor" opacity="0.45" />
    <path d="M162 18 C168 12 174 13 178 18 C174 23 168 24 162 18 Z" fill="currentColor" opacity="0.72" />
    <path d="M198 18 C192 12 186 13 182 18 C186 23 192 24 198 18 Z" fill="currentColor" opacity="0.72" />
    <circle cx="150" cy="18" r="3" stroke="currentColor" stroke-width="1.2" />
    <circle cx="210" cy="18" r="3" stroke="currentColor" stroke-width="1.2" />
  </svg>`;
}

export function eventIllustrationSVG(eventId) {
  switch (eventId) {
    case 'haldi':
      return `
      <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#FFF3D1" stroke="#D4AF37" stroke-width="1.5" />
        <path d="M22 46 Q14 30 28 24 Q34 36 26 48 Z" fill="#4D7C3F" />
        <path d="M66 46 Q74 30 60 24 Q54 36 62 48 Z" fill="#4D7C3F" />
        <path d="M22 48 Q44 68 66 48 L60 62 Q44 70 28 62 Z" fill="#C89B34" />
        <ellipse cx="44" cy="48" rx="22" ry="7" fill="#F2B705" stroke="#9A721E" stroke-width="1.2" />
        <circle cx="36" cy="36" r="5" fill="#F59E0B" />
        <circle cx="52" cy="34" r="5.5" fill="#EA580C" />
        <circle cx="44" cy="28" r="4.5" fill="#FBBF24" />
      </svg>`;
    case 'naandi':
      return `
      <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#FDF2E9" stroke="#D4AF37" stroke-width="1.5" />
        <path d="M44 34 L25 22 Q28 36 38 38 Z" fill="#3F7035" />
        <path d="M44 34 L63 22 Q60 36 50 38 Z" fill="#3F7035" />
        <path d="M44 32 L36 16 Q44 20 44 34 Z" fill="#528A44" />
        <path d="M44 32 L52 16 Q44 20 44 34 Z" fill="#528A44" />
        <ellipse cx="44" cy="33" rx="9" ry="11" fill="#7C4A26" />
        <path d="M33 41 L55 41 L51 46 C61 52 60 66 44 68 C28 66 27 52 37 46 Z" fill="#D4AF37" stroke="#8C6214" stroke-width="1.2" />
        <path d="M35 55 Q44 60 53 55" stroke="#6E1423" stroke-width="2" fill="none" />
        <circle cx="44" cy="54" r="2.2" fill="#6E1423" />
      </svg>`;
    case 'janavasam':
      return `
      <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#FDF2F4" stroke="#D4A656" stroke-width="1.5" />
        <line x1="44" y1="20" x2="44" y2="70" stroke="#9A721E" stroke-width="2.5" stroke-linecap="round" />
        <path d="M18 42 Q44 18 70 42 Q58 46 44 43 Q30 46 18 42 Z" fill="#B5445A" stroke="#E7C66E" stroke-width="1.6" />
        <path d="M23 43 L23 49 M33 44 L33 50 M44 43 L44 50 M55 44 L55 50 M65 43 L65 49" stroke="#F2D479" stroke-width="1.6" stroke-linecap="round" />
        <circle cx="44" cy="21" r="3" fill="#D4AF37" />
        <path d="M27 64 Q44 72 61 64" stroke="#E89A25" stroke-width="3" stroke-linecap="round" fill="none" />
        <circle cx="34" cy="66" r="2.5" fill="#FFFDF8" />
        <circle cx="44" cy="68" r="2.5" fill="#FFFDF8" />
        <circle cx="54" cy="66" r="2.5" fill="#FFFDF8" />
      </svg>`;
    case 'sangeet':
      return `
      <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#FAF4EE" stroke="#D4A656" stroke-width="1.5" />
        <circle cx="30" cy="56" r="12" fill="#8C4A1F" stroke="#D4AF37" stroke-width="1.6" />
        <circle cx="30" cy="56" r="5" fill="#D4AF37" opacity="0.6" />
        <line x1="38" y1="48" x2="62" y2="24" stroke="#6E3514" stroke-width="5" stroke-linecap="round" />
        <circle cx="63" cy="23" r="5" fill="#D4AF37" />
        <line x1="34" y1="52" x2="60" y2="26" stroke="#F7E3A1" stroke-width="1" />
        <path d="M56 50 L56 38 L65 36 L65 48" stroke="#B5445A" stroke-width="1.8" fill="none" />
        <circle cx="54" cy="50" r="2.5" fill="#B5445A" />
        <circle cx="63" cy="48" r="2.5" fill="#B5445A" />
      </svg>`;
    case 'muhurtham':
    default:
      return `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="48" cy="48" r="44" fill="#FDF2F4" stroke="#E4B86E" stroke-width="2" />
        <circle cx="48" cy="48" r="39" stroke="#D65B7A" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.55" />
        <!-- Intertwined Wedding Rings + Mangalsutra Motif -->
        <circle cx="38" cy="52" r="14" stroke="#D4A63A" stroke-width="3.2" fill="none" />
        <circle cx="58" cy="52" r="14" stroke="#D4A63A" stroke-width="3.2" fill="none" />
        <path d="M48 25 L52 33 L48 39 L44 33 Z" fill="#D65B7A" stroke="#F7E3A1" stroke-width="1" />
        <path d="M30 70 Q48 78 66 70" stroke="#D65B7A" stroke-width="2" stroke-dasharray="2 4" fill="none" />
      </svg>`;
  }
}

export function reachingHandsSVG() {
  return `
  <svg class="reaching-hands-svg" viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Left Groom Sleeve & Hand -->
    <g class="hand-left">
      <path d="M-10 46 L96 62 L88 106 L-10 96 Z" fill="#9BBCE3" stroke="#7A9EC9" stroke-width="1.5" />
      <path d="M88 61 L102 64 L94 107 L80 105 Z" fill="#FFFFFF" opacity="0.7" />
      <!-- Hand & Reaching Fingers -->
      <path d="M96 68 C116 68 134 74 152 79 C158 81 157 88 150 88 L130 85 C138 89 144 92 142 97 C140 101 132 100 124 96 C128 101 124 106 117 104 C106 102 96 99 89 96 Z"
            fill="#F6D5BE" stroke="#D9AD92" stroke-width="1.4" stroke-linejoin="round" />
    </g>

    <!-- Right Bride Sleeve & Hand -->
    <g class="hand-right">
      <path d="M370 46 L264 62 L272 106 L370 96 Z" fill="#F4B6C4" stroke="#DA8FA0" stroke-width="1.5" />
      <path d="M272 61 L258 64 L266 107 L280 105 Z" fill="#FFF8FA" opacity="0.75" />
      <!-- Hand & Reaching Fingers -->
      <path d="M264 68 C244 68 226 74 208 79 C202 81 203 88 210 88 L230 85 C222 89 216 92 218 97 C220 101 228 100 236 96 C232 101 236 106 243 104 C254 102 264 99 271 96 Z"
            fill="#F8DAC5" stroke="#D9AD92" stroke-width="1.4" stroke-linejoin="round" />
    </g>

    <!-- Tiny Heart Spark Between Fingertips -->
    <g class="hands-heart-spark" transform="translate(180, 74)">
      <path d="M0 9 C-9 2 -11 -7 -4 -10 C0 -12 0 -7 0 -7 C0 -7 0 -12 4 -10 C11 -7 9 2 0 9 Z" fill="#E36A84" />
      <circle cx="-13" cy="-8" r="2" fill="#E7C66E" />
      <circle cx="13" cy="-8" r="2" fill="#E7C66E" />
      <circle cx="0" cy="-16" r="1.8" fill="#F4B6C4" />
    </g>
  </svg>`;
}

export function floralCornerSVG() {
  return `
  <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Soft sage leaves -->
    <path d="M10 10 C32 18 44 38 36 58 C20 46 12 28 10 10 Z" fill="#8AA882" opacity="0.78" />
    <path d="M34 4 C58 8 76 22 76 42 C56 38 40 24 34 4 Z" fill="#A5C09D" opacity="0.75" />
    <path d="M4 38 C22 46 34 64 26 84 C12 72 4 56 4 38 Z" fill="#A5C09D" opacity="0.7" />
    <path d="M52 28 C78 24 98 34 108 50 C86 52 66 44 52 28 Z" fill="#7D9C75" opacity="0.6" />
    <!-- Blush rose blossoms -->
    <g transform="translate(26, 26)">
      <circle cx="0" cy="-10" r="9" fill="#F6C5CE" />
      <circle cx="10" cy="-3" r="9" fill="#F3B8C3" />
      <circle cx="6" cy="8" r="9" fill="#F6C5CE" />
      <circle cx="-6" cy="8" r="9" fill="#F3B8C3" />
      <circle cx="-10" cy="-3" r="9" fill="#FAD4DB" />
      <circle cx="0" cy="0" r="6" fill="#E893A4" />
      <circle cx="0" cy="0" r="2.5" fill="#F7DF8E" />
    </g>
    <g transform="translate(68, 18) scale(0.75)">
      <circle cx="0" cy="-10" r="9" fill="#FAD4DB" />
      <circle cx="10" cy="-3" r="9" fill="#F3B8C3" />
      <circle cx="6" cy="8" r="9" fill="#FAD4DB" />
      <circle cx="-6" cy="8" r="9" fill="#F6C5CE" />
      <circle cx="-10" cy="-3" r="9" fill="#F3B8C3" />
      <circle cx="0" cy="0" r="5" fill="#DF7E91" />
    </g>
    <g transform="translate(20, 68) scale(0.68)">
      <circle cx="0" cy="-10" r="9" fill="#FFF6EC" />
      <circle cx="10" cy="-3" r="9" fill="#FCE5EA" />
      <circle cx="6" cy="8" r="9" fill="#FFF6EC" />
      <circle cx="-6" cy="8" r="9" fill="#FAD4DB" />
      <circle cx="-10" cy="-3" r="9" fill="#FCE5EA" />
      <circle cx="0" cy="0" r="4.5" fill="#E7C66E" />
    </g>
    <!-- Delicate golden dots -->
    <circle cx="96" cy="18" r="2" fill="#D9A84E" opacity="0.7" />
    <circle cx="44" cy="64" r="2" fill="#D9A84E" opacity="0.65" />
    <circle cx="18" cy="100" r="1.8" fill="#D9A84E" opacity="0.6" />
  </svg>`;
}

export function toranamHeaderSVG() {
  return `
  <svg class="toranam-svg" viewBox="0 0 800 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 10 Q100 32 200 12 Q300 34 400 12 Q500 34 600 12 Q700 32 800 10" stroke="#C99E38" stroke-width="1.6" fill="none" />
    <g fill="#2C6E58" stroke="#184738" stroke-width="0.8">
      <path d="M40 16 Q34 34 40 44 Q46 34 40 16 Z" />
      <path d="M120 20 Q114 38 120 48 Q126 38 120 20 Z" />
      <path d="M200 13 Q194 31 200 41 Q206 31 200 13 Z" />
      <path d="M280 21 Q274 39 280 49 Q286 39 280 21 Z" />
      <path d="M360 16 Q354 34 360 44 Q366 34 360 16 Z" />
      <path d="M440 16 Q434 34 440 44 Q446 34 440 16 Z" />
      <path d="M520 21 Q514 39 520 49 Q526 39 520 21 Z" />
      <path d="M600 13 Q594 31 600 41 Q606 31 600 13 Z" />
      <path d="M680 20 Q674 38 680 48 Q686 38 680 20 Z" />
      <path d="M760 16 Q754 34 760 44 Q766 34 760 16 Z" />
    </g>
    <g>
      <circle cx="80" cy="22" r="4.5" fill="#FFFDF8" stroke="#E2D5B5" stroke-width="0.7" />
      <circle cx="160" cy="18" r="5" fill="#F0B342" />
      <circle cx="240" cy="20" r="4.5" fill="#FFFDF8" stroke="#E2D5B5" stroke-width="0.7" />
      <circle cx="320" cy="22" r="5" fill="#D9707B" />
      <circle cx="400" cy="14" r="6" fill="#F0B342" />
      <circle cx="480" cy="22" r="5" fill="#D9707B" />
      <circle cx="560" cy="20" r="4.5" fill="#FFFDF8" stroke="#E2D5B5" stroke-width="0.7" />
      <circle cx="640" cy="18" r="5" fill="#F0B342" />
      <circle cx="720" cy="22" r="4.5" fill="#FFFDF8" stroke="#E2D5B5" stroke-width="0.7" />
    </g>
  </svg>`;
}

export function promenadeSkySVG(isNight = false) {
  const id = isNight ? 'night' : 'day';
  if (isNight) {
    return `
    <svg class="backdrop-svg" viewBox="0 0 480 860" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#11162c" />
          <stop offset="46%" stop-color="#212344" />
          <stop offset="76%" stop-color="#372947" />
          <stop offset="100%" stop-color="#22343d" />
        </linearGradient>
      </defs>
      <rect width="480" height="860" fill="url(#sky-${id})" />
      <!-- Stars & crescent moon -->
      <g fill="#fff5d6" opacity="0.82">
        <circle cx="58" cy="72" r="1.4" /><circle cx="122" cy="48" r="1.1" /><circle cx="194" cy="95" r="1.5" />
        <circle cx="290" cy="54" r="1.2" /><circle cx="362" cy="82" r="1.7" /><circle cx="424" cy="60" r="1.2" />
        <circle cx="88" cy="142" r="1.1" /><circle cx="404" cy="148" r="1.4" /><circle cx="242" cy="128" r="1" />
      </g>
      <path d="M392 92a22 22 0 1 1-24-28 18 18 0 0 0 24 28z" fill="#ffe6a8" opacity="0.92" />
      <!-- Madurai Gopuram Silhouette in Moonlit Distance -->
      <g fill="#191b33" opacity="0.9">
        <path d="M188 616 L202 520 L212 520 L216 492 L226 492 L230 470 L250 470 L254 492 L264 492 L268 520 L278 520 L292 616 Z" />
        <line x1="240" y1="456" x2="240" y2="472" stroke="#ffdca8" stroke-width="2" />
        <circle cx="240" cy="454" r="3" fill="#ffdca8" />
      </g>
      <!-- Silhouetted Coconut Palms -->
      <g fill="#0e1726" opacity="0.9">
        <path d="M36 615 Q52 520 62 452 L70 454 Q60 524 48 615 Z" />
        <path d="M65 452 Q26 436 8 458 Q36 452 65 455 Z" />
        <path d="M65 452 Q36 414 24 424 Q46 434 65 455 Z" />
        <path d="M67 453 Q96 420 116 442 Q90 442 67 456 Z" />
        <path d="M67 455 Q102 454 114 476 Q88 466 67 457 Z" />
        <path d="M432 615 Q422 530 412 470 L404 472 Q414 532 422 615 Z" />
        <path d="M408 470 Q442 452 464 472 Q436 468 408 473 Z" />
        <path d="M408 470 Q374 452 356 472 Q382 468 408 473 Z" />
      </g>
      <!-- Temple Courtyard Balustrade & Glowing Heritage Lanterns -->
      <rect x="0" y="616" width="480" height="36" fill="#212438" />
      <rect x="0" y="612" width="480" height="6" fill="#3a3d56" />
      <g stroke="#2a3048" stroke-width="4">
        <line x1="88" y1="612" x2="88" y2="508" /><line x1="392" y1="612" x2="392" y2="508" />
      </g>
      <circle cx="88" cy="502" r="20" fill="#ffd993" opacity="0.25" />
      <circle cx="88" cy="502" r="6" fill="#ffe8b0" />
      <circle cx="392" cy="502" r="20" fill="#ffd993" opacity="0.25" />
      <circle cx="392" cy="502" r="6" fill="#ffe8b0" />
      <!-- Courtyard Road -->
      <rect x="0" y="652" width="480" height="208" fill="#1b1e2b" />
      <rect x="0" y="652" width="480" height="10" fill="#2d3142" />
    </svg>`;
  }

  return `
  <svg class="backdrop-svg" viewBox="0 0 480 860" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fdf0e0" />
        <stop offset="38%" stop-color="#f6cbb0" />
        <stop offset="72%" stop-color="#e39a8e" />
        <stop offset="100%" stop-color="#c96f74" />
      </linearGradient>
    </defs>
    <rect width="480" height="860" fill="url(#sky-${id})" />
    <!-- Warm Golden Twilight Glow -->
    <circle cx="240" cy="490" r="88" fill="#fff2cf" opacity="0.36" />
    <circle cx="240" cy="494" r="52" fill="#ffe5aa" opacity="0.72" />
    <!-- Soft Blush Dusk Clouds -->
    <path d="M52 215 Q82 198 112 206 Q135 192 162 208 Q182 212 175 224 L50 224 Z" fill="#fff7ec" opacity="0.55" />
    <path d="M312 182 Q342 164 374 174 Q398 164 422 182 L308 188 Z" fill="#fff7ec" opacity="0.5" />
    <!-- Madurai Heritage Temple Gopuram Skyline -->
    <g fill="#9d535c" opacity="0.46">
      <path d="M188 616 L204 516 L213 516 L218 488 L227 488 L231 466 L249 466 L253 488 L262 488 L267 516 L276 516 L292 616 Z" />
      <rect x="208" y="540" width="64" height="76" />
      <line x1="240" y1="452" x2="240" y2="466" stroke="#9d535c" stroke-width="2" />
    </g>
    <!-- Emerald Lake Reflection Strip -->
    <rect x="0" y="564" width="480" height="52" fill="#27796c" opacity="0.72" />
    <ellipse cx="240" cy="582" rx="64" ry="4" fill="#ffe9bd" opacity="0.48" />
    <ellipse cx="240" cy="596" rx="40" ry="2.8" fill="#ffe9bd" opacity="0.34" />
    <!-- Temple Courtyard Palm & Bougainvillea Framing -->
    <g fill="#23483e" opacity="0.88">
      <path d="M26 620 Q42 522 56 446 L65 448 Q52 526 38 620 Z" />
      <path d="M58 446 Q18 426 0 448 Q28 444 58 449 Z" />
      <path d="M58 446 Q30 404 12 414 Q36 426 58 449 Z" />
      <path d="M62 447 Q94 410 116 432 Q88 434 62 450 Z" />
      <path d="M62 449 Q98 448 112 470 Q84 460 62 451 Z" />
      <path d="M446 620 Q432 528 418 462 L410 464 Q422 530 434 620 Z" />
      <path d="M414 462 Q450 442 474 464 Q444 460 414 465 Z" />
      <path d="M414 462 Q380 442 358 464 Q388 460 414 465 Z" />
    </g>
    <!-- Crimson Bougainvillea & Gold Marigold Corner Blossoms -->
    <g opacity="0.92">
      <circle cx="24" cy="436" r="14" fill="#b83b4e" />
      <circle cx="42" cy="422" r="11" fill="#e09f3e" />
      <circle cx="456" cy="452" r="13" fill="#b83b4e" />
      <circle cx="436" cy="442" r="10" fill="#e09f3e" />
    </g>
    <!-- Heritage Courtyard Balustrade + Brass Lamps + Hanging Jasmine Garlands -->
    <rect x="0" y="616" width="480" height="38" fill="#ecd6b4" />
    <rect x="0" y="612" width="480" height="6" fill="#fff6e6" />
    <path d="M72 520 Q156 544 240 520 Q324 544 408 520" stroke="#fffef8" stroke-width="3.5" stroke-dasharray="2 7" opacity="0.82" />
    <g fill="#ccb089">
      <rect x="44" y="622" width="10" height="26" rx="2" /><rect x="92" y="622" width="10" height="26" rx="2" />
      <rect x="140" y="622" width="10" height="26" rx="2" /><rect x="330" y="622" width="10" height="26" rx="2" />
      <rect x="378" y="622" width="10" height="26" rx="2" /><rect x="426" y="622" width="10" height="26" rx="2" />
    </g>
    <g stroke="#29483e" stroke-width="4">
      <line x1="72" y1="612" x2="72" y2="508" /><line x1="408" y1="612" x2="408" y2="508" />
    </g>
    <circle cx="72" cy="502" r="14" fill="#ffe7ad" opacity="0.5" />
    <circle cx="72" cy="502" r="5" fill="#fffaf0" />
    <circle cx="408" cy="502" r="14" fill="#ffe7ad" opacity="0.5" />
    <circle cx="408" cy="502" r="5" fill="#fffaf0" />
    <!-- Stone Courtyard Path -->
    <rect x="0" y="654" width="480" height="206" fill="#685b58" />
    <rect x="0" y="654" width="480" height="12" fill="#877872" />
    <line x1="0" y1="735" x2="480" y2="735" stroke="#b9a99d" stroke-width="2" stroke-dasharray="18 14" opacity="0.45" />
  </svg>`;
}

export function autoRickshawSVG(idSuffix = 'hero') {
  // Cream-Ivory & Royal Crimson Marigold-Decorated Vintage Wedding Car (distinct from Chennai auto)
  return `
  <svg class="auto-svg" viewBox="0 0 340 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="170" cy="172" rx="138" ry="11" fill="#1b1410" opacity="0.28" />
    <!-- Vintage Cream Sedan Roof & Pillars -->
    <path d="M76 86 C88 46 118 32 162 32 C208 32 234 46 246 86 Z" fill="#fff9ee" stroke="#26201c" stroke-width="3" />
    <!-- Windows -->
    <path d="M92 84 C102 52 126 42 158 42 L158 84 Z" fill="#cbe5e3" stroke="#26201c" stroke-width="2.5" />
    <path d="M168 42 C198 42 222 52 234 84 L168 84 Z" fill="#cbe5e3" stroke="#26201c" stroke-width="2.5" />
    <path d="M174 48 L194 48 L184 78 L172 78 Z" fill="#ffffff" opacity="0.45" />
    <!-- Main Royal Crimson & Cream Body -->
    <path d="M28 124 C28 96 48 84 82 84 L262 84 C296 84 316 102 316 128 L316 144 L24 144 Z" fill="#b83b4e" stroke="#26201c" stroke-width="3" />
    <path d="M40 96 L284 96 C296 96 306 108 308 118 L34 118 Z" fill="#fff7e8" opacity="0.92" />
    <!-- Wedding Marigold & Jasmine Garland Draped Over Hood -->
    <path d="M236 86 Q272 108 304 98" stroke="#245c44" stroke-width="2.5" fill="none" />
    <circle cx="246" cy="92" r="5" fill="#e09f3e" /><circle cx="262" cy="99" r="5.5" fill="#fffef8" />
    <circle cx="278" cy="102" r="5.5" fill="#e09f3e" /><circle cx="294" cy="100" r="5" fill="#b83b4e" />
    <!-- Just Married Wedding Heart Emblem & Plate -->
    <rect x="132" y="100" width="52" height="17" rx="4" fill="#fffdf8" stroke="#b83b4e" stroke-width="2" />
    <text x="158" y="112" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="9.5" fill="#1e332e">D &#9829; V</text>
    <!-- Chrome Fender Bumper -->
    <rect x="20" y="132" width="300" height="11" rx="5.5" fill="#e8e2d8" stroke="#26201c" stroke-width="2.2" />
    <!-- Warm Headlight -->
    <circle cx="308" cy="115" r="10" fill="#fff4c4" stroke="#26201c" stroke-width="2.6" />
    <circle cx="308" cy="115" r="5" fill="#ffffff" />
    <!-- Spoked Whitewall Vintage Wheels -->
    <g id="wheel-back-${idSuffix}">
      <circle cx="86" cy="146" r="24" fill="#23201e" />
      <circle cx="86" cy="146" r="16" fill="#f7eedf" stroke="#23201e" stroke-width="2" />
      <circle cx="86" cy="146" r="7" fill="#d99b38" stroke="#23201e" stroke-width="1.5" />
    </g>
    <g id="wheel-front-${idSuffix}">
      <circle cx="256" cy="146" r="24" fill="#23201e" />
      <circle cx="256" cy="146" r="16" fill="#f7eedf" stroke="#23201e" stroke-width="2" />
      <circle cx="256" cy="146" r="7" fill="#d99b38" stroke="#23201e" stroke-width="1.5" />
    </g>
    <!-- Exhaust -->
    <rect x="12" y="138" width="16" height="6" rx="2" fill="#6b6b6b" stroke="#26201c" stroke-width="1.5" />
  </svg>`;
}

function moodFaceSVGs(isBride = false, isGroom = false) {
  // Tailored after Dinesh & Vaishnavi's actual photo & illustrated portrait:
  // Vaishnavi: oval face, dark curved brows, round dark bindi, tiny gold left-nostril stud, warm lips
  // Dinesh: warm skin, translucent-grey rounded-square eyeglasses, neat dark connected beard + moustache
  const glasses = isGroom
    ? `<g>
         <rect x="24" y="38" width="21" height="15" rx="4.5" fill="rgba(255,255,255,0.22)" stroke="#8c837c" stroke-width="2.6" />
         <rect x="55" y="38" width="21" height="15" rx="4.5" fill="rgba(255,255,255,0.22)" stroke="#8c837c" stroke-width="2.6" />
         <line x1="45" y1="44" x2="55" y2="44" stroke="#8c837c" stroke-width="2.5" />
         <line x1="28" y1="42" x2="34" y2="42" stroke="#ffffff" stroke-width="1.4" opacity="0.65" stroke-linecap="round" />
         <line x1="59" y1="42" x2="65" y2="42" stroke="#ffffff" stroke-width="1.4" opacity="0.65" stroke-linecap="round" />
       </g>`
    : '';
  const beard = isGroom
    ? `<path d="M22 54 Q23 78 50 84 Q77 78 78 54 C76 62 70 67 63 67 C58 67 54 63 50 63 C46 63 42 67 37 67 C30 67 24 62 22 54 Z" fill="#221916" opacity="0.92" />
       <path d="M36 61 Q50 56 64 61 Q58 63 50 62 Q42 63 36 61 Z" fill="#1e1513" />`
    : '';
  const brideDetails = isBride
    ? `<circle cx="50" cy="31" r="2.7" fill="#5e1722" />
       <circle cx="43.5" cy="54" r="1.25" fill="#f7df8e" stroke="#b37c24" stroke-width="0.4" />
       <path d="M47 52 Q50 55 53 52" stroke="#b57858" stroke-width="1.5" stroke-linecap="round" fill="none" />`
    : `<path d="M47 53 Q50 56 53 53" stroke="#a66845" stroke-width="1.5" stroke-linecap="round" fill="none" />`;

  // Mood 0: Natural Warm Smile matching real photo
  const m0 = `
  <svg data-m="0" class="on" viewBox="0 0 100 100" aria-hidden="true">
    ${beard}${brideDetails}
    <path d="M27 36 Q35 31 44 35" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <path d="M56 35 Q65 31 73 36" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <ellipse cx="35.5" cy="45" rx="4.2" ry="3.4" fill="#ffffff" />
    <ellipse cx="64.5" cy="45" rx="4.2" ry="3.4" fill="#ffffff" />
    <circle cx="35.5" cy="45" r="2.8" fill="#1b1411" /><circle cx="36.6" cy="43.8" r="1.1" fill="#ffffff" />
    <circle cx="64.5" cy="45" r="2.8" fill="#1b1411" /><circle cx="65.6" cy="43.8" r="1.1" fill="#ffffff" />
    <ellipse cx="26" cy="55" rx="5" ry="2.6" fill="#d97b74" opacity="0.34" />
    <ellipse cx="74" cy="55" rx="5" ry="2.6" fill="#d97b74" opacity="0.34" />
    ${glasses}
    <path d="M40 65 Q50 71 60 65" stroke="${isGroom ? '#e6c0b0' : '#8f303e'}" stroke-width="2.6" stroke-linecap="round" fill="none" />
  </svg>`;

  // Mood 1: Groom cheeky beaming grin, Bride playfully rolling eyebrows
  const m1 = isBride
    ? `<svg data-m="1" viewBox="0 0 100 100" aria-hidden="true">
        ${brideDetails}
        <path d="M27 33 Q35 35 44 37" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <path d="M73 33 Q65 35 56 37" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <ellipse cx="35.5" cy="45" rx="4.2" ry="3.3" fill="#ffffff" />
        <ellipse cx="64.5" cy="45" rx="4.2" ry="3.3" fill="#ffffff" />
        <circle cx="36.5" cy="45" r="2.8" fill="#1b1411" />
        <circle cx="65.5" cy="45" r="2.8" fill="#1b1411" />
        <ellipse cx="26" cy="55" rx="5.5" ry="3" fill="#e2553a" opacity="0.4" />
        <ellipse cx="74" cy="55" rx="5.5" ry="3" fill="#e2553a" opacity="0.4" />
        <path d="M42 66 Q50 63 58 66" stroke="#8f303e" stroke-width="2.6" stroke-linecap="round" fill="none" />
      </svg>`
    : `<svg data-m="1" viewBox="0 0 100 100" aria-hidden="true">
        ${beard}${brideDetails}
        <path d="M27 33 Q35 28 44 33" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <path d="M56 33 Q65 28 73 33" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <ellipse cx="35.5" cy="45" rx="4.2" ry="3.5" fill="#ffffff" />
        <ellipse cx="64.5" cy="45" rx="4.2" ry="3.5" fill="#ffffff" />
        <circle cx="35.5" cy="45" r="2.8" fill="#1b1411" /><circle cx="36.6" cy="43.8" r="1.1" fill="#ffffff" />
        <circle cx="64.5" cy="45" r="2.8" fill="#1b1411" /><circle cx="65.6" cy="43.8" r="1.1" fill="#ffffff" />
        ${glasses}
        <path d="M39 64 Q50 74 61 64 Z" fill="#ffffff" stroke="#8c5446" stroke-width="1.6" />
      </svg>`;

  // Mood 2: Bride happy wink, Groom thrilled blush
  const m2 = isBride
    ? `<svg data-m="2" viewBox="0 0 100 100" aria-hidden="true">
        ${brideDetails}
        <path d="M27 34 Q35 29 44 34" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <path d="M56 34 Q65 30 73 34" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <path d="M30 46 Q35.5 40 41 46" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <ellipse cx="64.5" cy="45" rx="4.2" ry="3.4" fill="#ffffff" />
        <circle cx="64.5" cy="45" r="2.8" fill="#1b1411" /><circle cx="65.6" cy="43.8" r="1.1" fill="#ffffff" />
        <ellipse cx="26" cy="55" rx="5.5" ry="3" fill="#e2553a" opacity="0.42" />
        <ellipse cx="74" cy="55" rx="5.5" ry="3" fill="#e2553a" opacity="0.42" />
        <path d="M39 64 Q50 72 61 64" stroke="#8f303e" stroke-width="2.6" stroke-linecap="round" fill="none" />
      </svg>`
    : `<svg data-m="2" viewBox="0 0 100 100" aria-hidden="true">
        ${beard}${brideDetails}
        <path d="M27 36 Q35 32 44 35" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <path d="M56 35 Q65 32 73 36" stroke="#1e1613" stroke-width="2.6" stroke-linecap="round" fill="none" />
        <circle cx="35.5" cy="45" r="3" fill="#1b1411" />
        <circle cx="64.5" cy="45" r="3" fill="#1b1411" />
        ${glasses}
        <path d="M41 65 Q50 71 59 65" stroke="#f0d5c8" stroke-width="2.5" stroke-linecap="round" fill="none" />
      </svg>`;

  // Mood 3: Pure Joy / Happy squinting smile!
  const m3 = `
  <svg data-m="3" viewBox="0 0 100 100" aria-hidden="true">
    ${beard}${brideDetails}
    <path d="M27 34 Q35 29 44 34" stroke="#1e1613" stroke-width="2.5" stroke-linecap="round" fill="none" />
    <path d="M56 34 Q65 29 73 34" stroke="#1e1613" stroke-width="2.5" stroke-linecap="round" fill="none" />
    <path d="M30 46 Q35.5 39 41 46" stroke="#1e1613" stroke-width="2.8" stroke-linecap="round" fill="none" />
    <path d="M59 46 Q64.5 39 70 46" stroke="#1e1613" stroke-width="2.8" stroke-linecap="round" fill="none" />
    <ellipse cx="25" cy="55" rx="6" ry="3.2" fill="#e2553a" opacity="0.46" />
    <ellipse cx="75" cy="55" rx="6" ry="3.2" fill="#e2553a" opacity="0.46" />
    ${glasses}
    <path d="M39 63 Q50 74 61 63 Z" fill="#ffffff" stroke="#8f303e" stroke-width="1.8" />
  </svg>`;

  return m0 + m1 + m2 + m3;
}

export function promenadeCoupleSVG({ isFinale = false } = {}) {
  // Custom hand-painted storybook character cutouts matching Vaishnavi & Dinesh
  return `
  <div class="who g" aria-hidden="true">
    <img class="body" src="/images/couple-bride.png?v=2" alt="Vaishnavi" />
    ${isFinale ? '' : '<i class="cue" id="cueG" aria-hidden="true"></i>'}
  </div>

  <div class="who b" aria-hidden="true">
    <img class="body" src="/images/couple-groom.png?v=2" alt="Dinesh" />
    ${isFinale ? '' : '<i class="cue" id="cueB" aria-hidden="true"></i>'}
  </div>
  ${isFinale ? '' : '<div class="hearts" aria-hidden="true"><i>&#9829;</i><i>&#9829;</i><i>&#9829;</i></div>'}
  `;
}

