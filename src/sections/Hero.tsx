import { LuArrowDown } from "react-icons/lu";
import { SocialLinks } from "../components/Icons";
import { Portrait } from "../components/Portrait";
import { education, person } from "../content";

export function Hero() {
  return (
    <section id="home" className="hero relative overflow-clip pt-16">
      <div className="wrap hero-grid py-10 sm:py-14 nav:min-h-[calc(100svh-4rem)] nav:py-12">
        <h1 className="hero-title font-display text-ink">
          {person.headline.map((line) => (
            <span key={line} className="drafted" data-text={line}>{line} </span>
          ))}
        </h1>
        <div className="hero-portrait relative">
          <Portrait priority sizes="(min-width: 1100px) 460px, (min-width: 640px) 420px, 92vw" className="portrait-frame aspect-[4/4.4] rounded-[28px] nav:aspect-[4/5]" imageClassName="object-[50%_0%]" />
          <p className="glass absolute inset-x-4 bottom-4 rounded-2xl px-4 py-3 leading-snug text-white">
            <strong className="font-semibold">Computer Science student</strong>
            <span className="block text-[16px] text-white/85">{education.school}, 200 Level</span>
          </p>
        </div>
        <div className="hero-copy">
          <p className="max-w-[58ch] text-lg text-ink-soft sm:text-xl">{person.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore My Projects <LuArrowDown aria-hidden="true" size={18} /></a>
            <a href="#contact" className="btn btn-ghost">Let’s Work Together</a>
          </div>
          <SocialLinks className="mt-7" />
        </div>
      </div>
    </section>
  );
}
