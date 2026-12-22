import { fallbackIcon, serviceIcons } from "../components/Icons";
import { services } from "../content";

export function Services({ onChoose }: { onChoose: (title: string) => void }) {
  return (
    <section id="services" className="section bg-raised-soft">
      <div className="wrap">
        <h2 className="h2 reveal">Services</h2>
        <p className="lead reveal">Work I take on or am developing professionally. Choose one to start a message about it.</p>
        <ul className="mt-8 grid md:grid-cols-2 md:gap-x-12">
          {services.map(({ id, title, text }) => {
            const Icon = serviceIcons[id] ?? fallbackIcon;
            return (
              <li key={id} className="reveal border-b border-line">
                <a href="#contact" onClick={() => onChoose(title)} className="group flex gap-5 py-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-raised text-sky transition-colors group-hover:bg-electric group-hover:text-white">
                    <Icon aria-hidden="true" size={23} />
                  </span>
                  <span>
                    <strong className="block text-[20px] leading-tight font-bold text-ink">{title}</strong>
                    <span className="mt-1 block text-lg leading-snug text-ink-soft">{text}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
