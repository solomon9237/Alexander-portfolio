import { LuAward } from "react-icons/lu";
import { certifications } from "../content";
import { usePaths } from "../lib/root";
import { findImage } from "../lib/site";

export function Certifications() {
  const { file } = usePaths();
  return (
    <section id="certifications" className="section pt-0">
      <div className="wrap">
        <h2 className="h2 reveal">Certifications</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {certifications.map(({ id, title, issuer, text }) => {
            const image = findImage(`certificates/${id}`);
            return (
              <li key={id} className="reveal flex flex-col gap-5 rounded-3xl border border-line bg-raised p-6 sm:flex-row sm:p-7">
                {image ? (
                  <a href={file(image)} target="_blank" rel="noopener noreferrer" aria-label={`View the ${title} certificate (opens in a new tab)`} className="shrink-0">
                    <img src={file(image)} alt={`${title} certificate`} loading="lazy" className="w-full rounded-xl sm:w-44" />
                  </a>
                ) : (
                  <LuAward aria-hidden="true" size={40} className="shrink-0 text-sky" />
                )}
                <div>
                  <h3 className="text-[22px] leading-tight font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-sky">{issuer}</p>
                  <p className="mt-3 text-lg text-ink-soft">{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
