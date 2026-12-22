import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import {
  LuAppWindow, LuBrainCircuit, LuCodeXml, LuImage, LuLayoutGrid, LuMegaphone, LuMessagesSquare, LuNetwork,
  LuPalette, LuPenTool, LuShieldCheck, LuSparkles, LuSwatchBook, LuTerminal, LuWandSparkles,
} from "react-icons/lu";
import type { SkillGroup } from "../content";
import { socials } from "../content";

const socialIcons: Record<(typeof socials)[number]["id"], IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
};

export const skillIcons: Record<SkillGroup["id"], IconType> = {
  software: LuCodeXml,
  security: LuShieldCheck,
  network: LuNetwork,
  ai: LuBrainCircuit,
  design: LuPenTool,
  business: LuMegaphone,
};

export const serviceIcons: Record<string, IconType> = {
  web: LuAppWindow,
  software: LuCodeXml,
  graphics: LuPenTool,
  image: LuImage,
  content: LuSparkles,
  prompt: LuTerminal,
  social: LuLayoutGrid,
  brand: LuSwatchBook,
  manage: LuMessagesSquare,
  creative: LuWandSparkles,
};

export const fallbackIcon: IconType = LuPalette;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = socialIcons[id];
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              className="grid size-11 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-electric hover:bg-electric hover:text-white"
            >
              <Icon aria-hidden="true" size={19} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
