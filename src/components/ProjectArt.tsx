import type { Project } from "../content";
import { usePaths } from "../lib/root";
import { hasFile } from "../lib/site";

const frame = { viewBox: "0 0 800 500", "aria-hidden": true, className: "block h-full w-full", preserveAspectRatio: "xMidYMid slice" } as const;

/** Orbits of people, posts and video around one centre. */
function CycleArt() {
  const people = [[178, 20, 25], [178, 150, 17], [178, 262, 21], [262, 38, 19], [262, 196, 27], [262, 318, 17]] as const;
  return (
    <svg {...frame}>
      <defs>
        <radialGradient id="cy-bg"><stop offset="0" stopColor="#2f7bff" /><stop offset=".55" stopColor="#123a92" /><stop offset="1" stopColor="#0b1d45" /></radialGradient>
        <linearGradient id="cy-a" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#9cc3ff" /></linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#cy-bg)" />
      <g fill="none" stroke="#a9ccff" strokeOpacity=".45" strokeWidth="2">
        <circle cx="400" cy="250" r="105" /><circle cx="400" cy="250" r="178" /><circle cx="400" cy="250" r="262" /><circle cx="400" cy="250" r="350" />
      </g>
      <g className="art-orbit">
        {people.map(([r, deg, size]) => {
          const a = (deg * Math.PI) / 180;
          const x = Math.round(400 + r * Math.cos(a));
          const y = Math.round(250 + r * Math.sin(a));
          return (
            <g key={`${r}-${deg}`}>
              <circle cx={x} cy={y} r={size} fill="url(#cy-a)" />
              <circle cx={x} cy={y - size * 0.22} r={size * 0.3} fill="#123a92" />
              <path d={`M${x - size * 0.52} ${y + size * 0.6}a${size * 0.52} ${size * 0.46} 0 0 1 ${size * 1.04} 0z`} fill="#123a92" />
            </g>
          );
        })}
      </g>
      <rect x="338" y="164" width="124" height="172" rx="22" fill="#071126" />
      <path d="M383 222v56l46-28z" fill="#fff" strokeLinejoin="round" stroke="#fff" strokeWidth="6" />
      <rect x="360" y="308" width="80" height="6" rx="3" fill="#2a4687" /><rect x="360" y="308" width="38" height="6" rx="3" fill="#fff" />
    </svg>
  );
}

/** One scene, cropped to the shapes a filmmaker needs. */
function StudioArt() {
  const crops = [
    { x: 60, y: 118, w: 384, h: 216, label: "16:9" },
    { x: 468, y: 118, w: 122, h: 216, label: "9:16" },
    { x: 614, y: 206, w: 128, h: 128, label: "1:1" },
  ];
  return (
    <svg {...frame}>
      <defs>
        <linearGradient id="st-sky" x2="0" y2="1"><stop stopColor="#1c2f7a" /><stop offset=".5" stopColor="#c65a7c" /><stop offset="1" stopColor="#ffc07a" /></linearGradient>
        <linearGradient id="st-bg" x2="1" y2="1"><stop stopColor="#132c66" /><stop offset="1" stopColor="#0a1734" /></linearGradient>
        <symbol id="st-scene" viewBox="0 0 160 160" preserveAspectRatio="xMidYMax slice">
          <rect x="-160" width="480" height="160" fill="url(#st-sky)" />
          <circle cx="92" cy="90" r="21" fill="#ffe9bd" />
          <path d="M-160 124q80-30 150-10t120 2 210-4v60h-480z" fill="#5a2a57" />
          <path d="M-160 142q120-18 240-6t240-4v40h-480z" fill="#1f1236" />
          <path d="M62 140c-1-15 2-27 9-27s10 12 9 27z" fill="#0d0820" /><circle cx="71" cy="106" r="6.5" fill="#0d0820" />
          <path d="M112 142q3-30-2-50m0 0q-13-8-21 1m21-1q-4-14-17-13m17 13q5-14 18-11m-18 11q14-5 20 5" fill="none" stroke="#0d0820" strokeWidth="3.4" strokeLinecap="round" />
        </symbol>
      </defs>
      <rect width="800" height="500" fill="url(#st-bg)" />
      {crops.map(({ x, y, w, h, label }) => (
        <g key={label} className="art-crop">
          <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}><use href="#st-scene" width={w} height={h} /></svg>
          <rect x={x} y={y} width={w} height={h} fill="none" stroke="#fff" strokeWidth="4" />
          <text x={x} y={y + h + 40} fill="#dbe8ff" fontSize="28" fontWeight="600">{label}</text>
        </g>
      ))}
    </svg>
  );
}

/** What a misleading link looks like once it is taken apart. */
function PhishingArt() {
  return (
    <svg {...frame}>
      <defs><linearGradient id="ph-bg" x2="1" y2="1"><stop stopColor="#1d2a78" /><stop offset="1" stopColor="#0b1536" /></linearGradient></defs>
      <rect width="800" height="500" fill="url(#ph-bg)" />
      <rect x="56" y="196" width="688" height="98" rx="49" fill="#f3f7ff" />
      <g fontSize="37" fontWeight="600">
        <text x="92" y="258" fill="#b3243f" textLength="104" lengthAdjust="spacingAndGlyphs">http://</text>
        <text x="200" y="258" fill="#4a5878" textLength="190" lengthAdjust="spacingAndGlyphs">your-bank.</text>
        <text x="394" y="258" fill="#b3243f" textLength="312" lengthAdjust="spacingAndGlyphs">login-help.example</text>
      </g>
      <g fill="none" stroke="#ff9db0" strokeWidth="4" strokeLinecap="round">
        <path d="M94 278h100M144 278v68" /><path d="M396 278h308M550 278v68" /><path d="M202 212h184M294 212v-54" stroke="#a9ccff" />
      </g>
      <g fontSize="30" fontWeight="600" fill="#fff">
        <text x="92" y="386">Not secure</text><text x="430" y="386">The real address</text><text x="202" y="138">A name you trust</text>
      </g>
    </svg>
  );
}

/** A stack of browser windows, one per build. */
function WebArt() {
  return (
    <svg {...frame}>
      <defs><linearGradient id="wb-bg" x2="1" y2="1"><stop stopColor="#0f5fd6" /><stop offset="1" stopColor="#0b1d4d" /></linearGradient></defs>
      <rect width="800" height="500" fill="url(#wb-bg)" />
      <g className="art-back"><rect x="290" y="70" width="430" height="290" rx="18" fill="#0a1a3c" /><rect x="320" y="136" width="370" height="150" rx="10" fill="#17356f" /><circle cx="318" cy="103" r="7" fill="#2f7bff" /><circle cx="340" cy="103" r="7" fill="#24407a" /><rect x="560" y="310" width="130" height="14" rx="7" fill="#24407a" /></g>
      <g>
        <rect x="80" y="140" width="450" height="300" rx="18" fill="#f3f7ff" />
        <path d="M80 158a18 18 0 0 1 18-18h414a18 18 0 0 1 18 18v30H80z" fill="#cfe0ff" />
        <circle cx="108" cy="164" r="7" fill="#2f7bff" /><circle cx="130" cy="164" r="7" fill="#8fbcff" /><circle cx="152" cy="164" r="7" fill="#fff" />
        <circle cx="190" cy="312" r="66" fill="none" stroke="#cfe0ff" strokeWidth="22" />
        <circle cx="190" cy="312" r="66" fill="none" stroke="#2f7bff" strokeWidth="22" strokeLinecap="round" strokeDasharray="270 415" transform="rotate(-90 190 312)" />
        <g fill="#cfe0ff"><rect x="300" y="238" width="196" height="38" rx="10" /><rect x="300" y="292" width="196" height="38" rx="10" /><rect x="300" y="346" width="196" height="38" rx="10" /></g>
        <g fill="#0b1d4d"><rect x="316" y="253" width="96" height="8" rx="4" /><rect x="316" y="307" width="126" height="8" rx="4" /><rect x="316" y="361" width="76" height="8" rx="4" /></g>
      </g>
    </svg>
  );
}

const artwork = { cycle: CycleArt, studio: StudioArt, phishing: PhishingArt, web: WebArt };

export function ProjectArt({ project }: { project: Project }) {
  const { file } = usePaths();
  const path = project.image && `images/${project.image}`;
  if (path && hasFile(path)) {
    return <img src={file(path)} alt={`Screenshot of ${project.name}`} width={800} height={500} loading="lazy" className="h-full w-full object-cover" />;
  }
  const Art = artwork[project.art];
  return <Art />;
}
