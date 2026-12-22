import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaJava } from "react-icons/fa6";
import {
  LuBookOpenCheck, LuBot, LuCable, LuCalendarRange, LuCamera, LuClapperboard, LuCrop, LuDatabase, LuEye, LuFingerprint,
  LuFishOff, LuGlobeLock, LuImagePlus, LuLayoutGrid, LuLightbulb, LuLockKeyhole, LuMegaphone, LuMessagesSquare,
  LuMonitorSmartphone, LuNetwork, LuPanelsTopLeft, LuPenTool, LuPlug, LuRouter, LuScanSearch, LuServer, LuServerCog,
  LuShield, LuSmartphone, LuSparkles, LuTerminal, LuTrendingUp, LuWorkflow, LuBrainCircuit,
} from "react-icons/lu";
import { SiCisco, SiCss, SiGit, SiHtml5, SiJavascript, SiPython } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { skillLevels } from "../content";

/** Real logos carry their brand colour; other skills use a plain icon. */
const icons: Record<string, [IconType, string?]> = {
  Python: [SiPython, "#ffd43b"],
  Java: [FaJava, "#ff9d3c"],
  HTML5: [SiHtml5, "#ff7a50"],
  CSS3: [SiCss, "#b794f6"],
  JavaScript: [SiJavascript, "#f7df1e"],
  "Responsive web development": [LuMonitorSmartphone],
  "Frontend development": [LuPanelsTopLeft],
  "Backend development": [LuServer],
  "Application development": [LuSmartphone],
  "Git and GitHub": [SiGit, "#ff7a5c"],
  "Visual Studio Code": [VscVscode, "#5cc0ff"],
  "API integration": [LuPlug],
  "Database concepts": [LuDatabase],
  "Cybersecurity fundamentals": [LuShield],
  "Introduction to Cyber Security": [LuBookOpenCheck],
  "Fraud detection concepts": [LuScanSearch],
  "Phishing detection": [LuFishOff],
  "Web security awareness": [LuGlobeLock],
  "Digital security": [LuLockKeyhole],
  "Network security fundamentals": [LuServerCog],
  "Computer networking fundamentals": [LuNetwork],
  "Network infrastructure concepts": [LuRouter],
  "Networking technologies": [LuCable],
  "Cisco Networking Academy learning": [SiCisco, "#3cc4f0"],
  "AI content creation": [LuSparkles],
  "AI image generation": [LuImagePlus],
  "AI prompt engineering": [LuTerminal],
  "AI workflow design": [LuWorkflow],
  "AI-assisted development": [LuBot],
  "Generative AI": [LuBrainCircuit],
  "AI creative solutions": [LuLightbulb],
  "Professional graphics design": [LuPenTool],
  "Digital branding": [LuFingerprint],
  "Social media design": [LuLayoutGrid],
  "Photo editing": [LuCrop],
  "Visual communication": [LuEye],
  "Creative direction": [LuClapperboard],
  "Social media management": [LuMessagesSquare],
  "Facebook and Instagram business pages": [FaFacebookF, "#6ba6ff"],
  "Digital marketing": [LuMegaphone],
  "Content strategy": [LuCalendarRange],
  "Brand development": [LuTrendingUp],
  "Creative content production": [LuCamera],
};

interface SkillItemProps {
  name: string;
  note?: string;
  fallback: IconType;
}

export function SkillItem({ name, note, fallback }: SkillItemProps) {
  const [Icon, color] = icons[name] ?? [fallback];
  const level = skillLevels[name];
  const percent = level === undefined ? undefined : Math.min(100, Math.max(0, Math.round(level)));
  return (
    <li className="flex break-inside-avoid items-center gap-3 py-2">
      <span className="skill-logo grid size-10 shrink-0 place-items-center rounded-xl" style={color ? { color } : undefined}>
        <Icon aria-hidden="true" size={21} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3 leading-snug">
          <span className="min-w-0">
            {name}
            {note && <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-[15px] text-white">{note}</span>}
          </span>
          {percent !== undefined && <span className="font-semibold text-white tabular-nums">{percent}%</span>}
        </span>
        {percent !== undefined && (
          <span aria-hidden="true" className="skill-track mt-1.5 block">
            <span className="skill-bar block" style={{ "--level": `${percent}%` } as CSSProperties} />
          </span>
        )}
      </span>
    </li>
  );
}
