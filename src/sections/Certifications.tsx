import { LuArrowUpRight, LuAward } from "react-icons/lu";
import { certifications } from "../content";
import { usePaths } from "../lib/root";
import { findImage } from "../lib/site";

export function Certifications() {
  const { file } = usePaths();
  return (
    <section id="certifications" className="section band-soft pt-0">
      <div className="wrap">
        <h2 className="h2 reveal">Certifications</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 nav:grid-cols-3">
          {certifications.map(({ id, title, issuer, text, date }) => {
            const image = findImage(`certificates/${id}`);
            return (
              <li key={id} className="reveal flex min-w-0 flex-col overflow-hidden rounded-3xl bg-raised">
                {image ? (
                  <a
                    href={file(image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block aspect-[4/3] bg-white"
                  >
                    <img src={file(image)} alt={`${title} certificate`} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
                  </a>
                ) : (
                  <div className="grid aspect-[4/3] place-items-center bg-linear-to-br from-electric-deep to-[#0c2a6b]">
                    <LuAward aria-hidden="true" size={72} className="text-white/85" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-[22px] leading-tight font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-sky">{issuer}</p>
                  <p className="mt-3 text-lg leading-snug text-ink-soft">{text}</p>
                  {date && <p className="mt-3 text-ink-soft">Completed {date}</p>}
                  {image && (
                    <a href={file(image)} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${title} (opens in a new tab)`} className="mt-4 inline-flex items-center gap-2 py-1 font-semibold text-ink underline decoration-electric decoration-2 underline-offset-4 hover:text-sky">
                      View certificate <LuArrowUpRight aria-hidden="true" size={18} />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
