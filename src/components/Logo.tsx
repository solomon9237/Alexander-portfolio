/** The full ASU.TECH logo. The tab icon (public/favicon.svg) uses the monogram alone. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="266 266 2668 533" aria-hidden="true" className={className}>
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
      <g transform="translate(64.9 89.2) scale(.4335)">
        <path d="M464 710 601 847V1263.5L839 1502H1208.5L1447 1263.5V847L1584 710V1321L1266 1639H782L464 1321Z" fill="url(#logo-u)" />
        <path d="M1024 409 1365 750V861H1229V807L1024 602.5 819.5 807V942H1365V1230L1175.5 1421H901V1283.5H1118L1229 1173.5V1079H682.5V750Z" fill="url(#logo-blue)" />
        <path d="M682.5 1161H819.5V1366.5L682.5 1230Z" fill="#fff" />
      </g>
      <path d="M995 426h74l119 279h-71l-24-59H970l-24 59h-70ZM1031.5 498 990 599h83Z M1271 426h194v59h-169l-25 25 25 26h119l59 59v51l-59 59h-194v-59h170l25-25-25-26h-120l-59-59v-51Z M1521 426h58v187l33 33h85l32-33V426h59v212l-67 67h-133l-67-67Z" fill="#fff" />
      <path d="M1832 646h59v59h-59z" fill="#2e7bff" />
      <path d="M1941 426h217v35h-91v244h-35V461h-91Z M2205 426h184v35h-149v87h129v35h-129v87h149v35h-184Z M2498 426h155v35h-140l-37 37v135l37 37h140v35h-155l-57-57V484Z M2711 426h35v122h153V426h35v279h-35V583h-153v122h-35Z" fill="#c3cedc" />
    </svg>
  );
}
