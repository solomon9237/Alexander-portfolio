import { education } from "../content";

export function Education() {
  return (
    <section id="education" className="section band-soft">
      <div className="wrap grid gap-10 nav:grid-cols-2 nav:gap-20">
        <div className="reveal">
          <h2 className="h2">Education</h2>
          <p className="mt-6 text-2xl leading-snug font-semibold text-ink">{education.degree}</p>
          <p className="mt-1 text-xl text-sky">{education.school}</p>
          <p className="mt-5 max-w-[56ch] text-lg text-ink-soft">{education.statement}</p>
        </div>
        <ol className="reveal nav:pt-3">
          {education.levels.map(({ title, status, text, current }) => (
            <li key={title} className="relative border-l-2 border-line pb-10 pl-8 last:pb-0">
              <span aria-hidden="true" className={`absolute top-1 -left-[11px] size-5 rounded-full border-4 border-base ${current ? "bg-electric ring-4 ring-electric/30" : "bg-line"}`} />
              <h3 className="text-[22px] leading-tight font-bold text-ink">{title}</h3>
              <p className={`mt-1 font-semibold ${current ? "text-sky" : "text-ink-soft"}`}>{status}</p>
              <p className="mt-2 max-w-[52ch] text-lg text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
