<template>
<svg class="house" viewBox="0 0 640 455" role="img" aria-label="Illustrative gable house and attached garage. Dimension lines mark the peak, eave, width and length.">
  <defs>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#bdd6c9" stroke-width=".9"/>
    </pattern>
    <pattern id="siding" width="6" height="8" patternUnits="userSpaceOnUse" patternTransform="skewY(16.7)">
      <path d="M0 0H6" stroke="#8ebaaa" stroke-width="1"/>
    </pattern>
    <pattern id="roof" width="12" height="14" patternUnits="userSpaceOnUse" patternTransform="skewX(53)">
      <path d="M0 0V14" stroke="#91c7b5" stroke-width="2"/>
    </pattern>
    <radialGradient id="edge"><stop offset=".52" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <mask id="fade"><rect width="640" height="455" fill="url(#edge)"/></mask>
    <g id="window" stroke="#184b41">
      <rect width="46" height="53" fill="#fafbf4"/>
      <rect x="4" y="4" width="38" height="45" fill="#9ccebf"/>
      <path d="M4 4H42L4 41Z" fill="#c2e1d7" stroke="none"/>
      <path d="M23 4V49M4 25H42M-3 53H49" stroke-width="2"/>
    </g>
  </defs>
  <rect width="640" height="455" fill="url(#grid)" mask="url(#fade)"/>
  <g fill="none" stroke="#8aafa2" stroke-dasharray="5 6" stroke-width="1">
    <path d="M47 246L493 380M14 292L330 134M241 362L570 197M390 396L605 288M46 105H203M32 151H90M204 104V20M361 28V3M567 312V148M454 368V399"/>
  </g>
  <path d="M84 257L451 367L596 300L389 165L207 186Z" fill="#c8dfd1"/>
  <g stroke="#16493e" stroke-width="1.8" stroke-linejoin="round">
    <path d="M90 256V151L204 104L318 219V324Z" fill="#f9faf1"/>
    <path d="M90 256V151L204 104L318 219V324Z" fill="url(#siding)"/>
    <path d="M318 219L475 141V246L318 324Z" fill="#95c0b0"/>
    <path d="M204 96L361 18L488 145L331 223Z" fill="#286758"/>
    <path d="M204 96L361 18L488 145L331 223Z" fill="url(#roof)"/>
    <path d="M77 148L204 96L331 223V231L204 104L77 156Z" fill="#f9fbf5"/>
    <path d="M331 223L488 145V153L331 231Z" fill="#609482"/>
    <path d="M90 248L318 316V324L90 256Z" fill="#a8c8b9"/>
    <g transform="matrix(1 .30 0 1 90 151)">
      <use href="#window" x="19" y="20"/><use href="#window" x="161" y="20"/>
      <rect x="92" y="20" width="42" height="84" fill="#fcfcf4"/>
      <rect x="96" y="24" width="34" height="80" fill="#326859"/>
      <rect x="102" y="30" width="22" height="30" fill="#b3dbca"/>
      <path d="M113 30V60M102 45H124M102 68H124V97H102Z" fill="none"/>
      <circle cx="126" cy="65" r="2.1" fill="#ffb06c" stroke="none"/>
      <circle cx="114" cy="-28" r="13" fill="#b3dbca"/>
      <path d="M101 -28H127M114 -41V-15M0 0H228"/>
    </g>
    <path d="M173 281L233 299L218 307L158 289Z" fill="#dbe5d9"/>
    <path d="M158 289V294L218 312V307Z" fill="#9cbdaf"/>
    <path d="M311 322V235L383 204L455 278V365Z" fill="#fffdf2"/>
    <path d="M311 322V235L383 204L455 278V365Z" fill="url(#siding)"/>
    <path d="M455 278L567 222V309L455 365Z" fill="#a0c9b7"/>
    <path d="M383 196L495 140L577 223L465 279Z" fill="#397969"/>
    <path d="M383 196L495 140L577 223L465 279Z" fill="url(#roof)"/>
    <path d="M301 231L383 196L465 279V287L383 204L301 239Z" fill="#fbfff9"/>
    <path d="M465 279L577 223V231L465 287Z" fill="#669786"/>
    <g transform="matrix(1 .30 0 1 327 258)">
      <rect width="112" height="69" fill="#dceee4"/>
      <path d="M0 17H112M0 34H112M0 51H112" stroke-width="1"/>
      <rect v-for="n in 4" :key="n" :x="7+(n-1)*26" y="5" width="19" height="8" fill="#639786" stroke-width="1"/>
    </g>
    <use href="#window" transform="matrix(.8 -.4 0 .84 491 272)"/>
  </g>
  <g stroke="#af5823" stroke-width="1.5" fill="none">
    <path d="M41 104V256M36 109L46 99M36 261L46 251M65 151V256M60 156L70 146M60 261L70 251M85 285L310 353M85 279V291M310 347V359M472 389L585 333M472 383V395M585 327V339"/>
  </g>
  <g fill="#90411b" font-size="14" font-weight="600" text-anchor="middle">
    <text transform="translate(30 181) rotate(-90)">Peak</text><text transform="translate(58 204) rotate(-90)">Eave</text>
    <text transform="translate(194 339) rotate(16.7)">Width</text><text transform="translate(538 377) rotate(-26.6)">Length</text>
  </g>
</svg>
</template>
