/** The ASU monogram. Same drawing as public/favicon.svg and public/apple-touch-icon.png. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="409 409 1230 1230" aria-hidden="true">
      <defs>
        <linearGradient id="logo-blue" gradientUnits="userSpaceOnUse" x1="743" y1="608" x2="1251" y2="1360">
          <stop stopColor="#448cfd" />
          <stop offset="1" stopColor="#2468f6" />
        </linearGradient>
        <linearGradient id="logo-u" gradientUnits="userSpaceOnUse" x1="552" y1="633" x2="1495" y2="1415">
          <stop stopColor="#ecf1f8" />
          <stop offset="1" stopColor="#aab7c9" />
        </linearGradient>
      </defs>
      <path d="M464 710 601 847V1263.5L839 1502H1208.5L1447 1263.5V847L1584 710V1321L1266 1639H782L464 1321Z" fill="url(#logo-u)" />
      <path d="M1024 409 1365 750V861H1229V807L1024 602.5 819.5 807V942H1365V1230L1175.5 1421H901V1283.5H1118L1229 1173.5V1079H682.5V750Z" fill="url(#logo-blue)" />
      <path d="M682.5 1161H819.5V1366.5L682.5 1230Z" fill="#fff" />
    </svg>
  );
}
