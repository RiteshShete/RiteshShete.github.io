// The car used by the Lynx page and prototype. An unbadged electric SUV, drawn from common compact-SUV proportions.
const SUV = (() => {
  const spoke = (a) =>
    `<g transform="rotate(${a})"><path d="M-9-10L-15-43-3-46 0-14 3-46 15-43 9-10z" fill="url(#suvR)"/><path d="M-15-43L-3-46-1-24-9-12z" fill="#3b454a"/></g>`;
  const wheel = (x) =>
    `<g transform="translate(${x} 262) scale(1.06)"><circle r="61" fill="#15191b"/><circle r="61" fill="none" stroke="#2f3639" stroke-width="3"/><circle r="49" fill="#22292c"/><circle r="30" fill="#59646a"/><circle r="30" fill="none" stroke="#7d898e" stroke-width="2" stroke-dasharray="3 5"/>${[0, 72, 144, 216, 288].map(spoke).join('')}<circle r="48" fill="none" stroke="#c4ced2" stroke-width="2.5"/><circle r="10" fill="#1b2124" stroke="#a9b4b9" stroke-width="2"/></g>`;
  return `<svg class="carsvg" viewBox="50 24 830 316" role="img" aria-label="A blue electric SUV, side view"><defs>
<linearGradient id="suvB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63b3c6"/><stop offset=".16" stop-color="#2f8ba3"/><stop offset=".34" stop-color="#1d6f87"/><stop offset=".5" stop-color="#2a859c"/><stop offset=".74" stop-color="#155a70"/><stop offset="1" stop-color="#0c3c4c"/></linearGradient>
<linearGradient id="suvG" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#52656d"/><stop offset=".45" stop-color="#27343a"/><stop offset="1" stop-color="#141c20"/></linearGradient>
<linearGradient id="suvK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#59656b"/><stop offset=".12" stop-color="#20282c"/><stop offset="1" stop-color="#11171a"/></linearGradient>
<linearGradient id="suvR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f7f8"/><stop offset="1" stop-color="#96a2a8"/></linearGradient>
<linearGradient id="suvE" x1="0" x2="1"><stop offset="0" stop-color="#062430" stop-opacity=".6"/><stop offset=".14" stop-color="#062430" stop-opacity="0"/><stop offset=".84" stop-color="#062430" stop-opacity="0"/><stop offset="1" stop-color="#062430" stop-opacity=".45"/></linearGradient>
<radialGradient id="suvS"><stop offset="0" stop-color="#0b2028" stop-opacity=".55"/><stop offset=".7" stop-color="#0b2028" stop-opacity=".3"/><stop offset="1" stop-color="#0b2028" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(66 -14) scale(.86 1.08)"><ellipse cx="456" cy="316" rx="460" ry="20" fill="url(#suvS)"/>
<path d="M74 158C92 108 124 78 196 70c86-16 190-17 250-8 66 8 122 40 164 82l6 14z" fill="url(#suvK)"/>
<path d="M210 66c84-13 172-13 236-6" fill="none" stroke="#9aa7ad" stroke-width="5" stroke-linecap="round"/><path d="M228 67v7M428 60v8" stroke="#9aa7ad" stroke-width="5"/>
<path d="M62 236c-4-30-3-62 8-84 12-8 66-10 122-10l390-2c84 0 164 4 224 12 30 5 42 20 46 46l5 64c0 14-10 20-26 20H92c-18 0-26-18-30-46z" fill="url(#suvB)"/>
<path d="M62 236c-4-30-3-62 8-84 12-8 66-10 122-10l390-2c84 0 164 4 224 12 30 5 42 20 46 46l5 64c0 14-10 20-26 20H92c-18 0-26-18-30-46z" fill="url(#suvE)"/>
<path d="M612 143c70 0 140 4 190 12" fill="none" stroke="#b9e2ec" stroke-width="3" opacity=".8"/><path d="M80 186c150-12 400-14 690-2" fill="none" stroke="#a5d8e4" stroke-width="2.5" opacity=".75"/><path d="M280 236c110 10 230 8 330-6" fill="none" stroke="#7cc3d3" stroke-width="7" opacity=".22"/>
<path d="M190 141l40-44c8-8 16-12 28-14l40-4v61zM308 78c40-4 82-4 122-1l12 63H308zM442 78c50 7 92 32 126 62H454z" fill="url(#suvG)"/>
<path d="M330 78l-28 62h26l28-62zM476 88l-16 52h30l12-40z" fill="#fff" opacity=".12"/>
<path d="M112 142l28-36c10-10 24-16 44-18l-38 54z" fill="#2a363c"/>
<path d="M598 142l-404 3-34-3 54-62" fill="none" stroke="#e9eff1" stroke-width="6" stroke-linejoin="round"/>
<path d="M302 146c-6 40-8 80 6 122M446 146c2 44 2 84-2 122M592 148c10 30 6 84-16 120" fill="none" stroke="#0a3442" stroke-width="2.5"/><path d="M303.500 146c-6 40-8 80 6 122M447.500 146c2 44 2 84-2 122" fill="none" stroke="#8fccd9" stroke-width="1" opacity=".7"/>
<path d="M318 171h42v8h-42zM462 170h42v8h-42z" fill="#0f4456"/><path d="M318 170h42M462 169h42" stroke="#a8dbe6" stroke-width="2.500"/>
<path d="M552 138c0-13 8-20 26-20 18 1 28 9 28 20l-8 8h-38z" fill="url(#suvB)" stroke="#0a3442" stroke-width="1.500"/><path d="M556 140h46l-6 8h-34z" fill="#14191c"/>
<path d="M62 252c60-6 60 0 66-2l6-36c4-18 16-30 34-30h76c18 0 30 12 34 30l10 40h320l10-40c4-18 16-30 34-30h76c18 0 30 12 34 30l6 34 85-6 2 24c0 14-10 20-26 20H92c-16 0-26-12-30-34z" fill="#1a2023"/>
<path d="M296 262h314" stroke="#d3dbde" stroke-width="5"/><path d="M788 276l64-5-2 9c-3 7-10 10-20 10h-46zM70 280h46l8 12H92c-10 0-18-4-22-12z" fill="#cfd8db"/>
<path d="M744 160c40 0 74 4 104 12l4 14c-36-10-70-13-104-13z" fill="#f6fdff" stroke="#0a3442" stroke-width="1.500"/><path d="M790 194l62 6 5 38-46 4z" fill="#0e1417"/><path d="M812 204l36 4 1 9-33-3zM818 222l32 2 1 9-30-1z" fill="#eafaff"/>
<path d="M64 166l70-5-10 15-62 8z" fill="#c4170b"/><path d="M68 169l58-4" stroke="#ff8d80" stroke-width="2.500"/><path d="M58 196v34" stroke="#7a0e06" stroke-width="3"/>
</g>${wheel(243)}${wheel(675)}</svg>`;
})();
