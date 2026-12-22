import { LuDownload } from "react-icons/lu";
import { Portrait } from "../components/Portrait";
import { about } from "../content";
import { usePaths } from "../lib/root";
import { CV_FILE, hasCv } from "../lib/site";

export function About() {
  const { file } = usePaths();
  return (
    <section id="about" className="section bg-raised-soft">
      <div className="wrap grid gap-10 nav:grid-cols-[1.25fr_1fr] nav:gap-20">
        <div className="reveal">
          <h2 className="h2">About me</h2>
          <div className="mt-6 max-w-[62ch] space-y-5 text-lg text-ink-soft about-text">
            {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
          {hasCv && (
            <a href={file(CV_FILE)} download="Alexander-Solomon-Ushahemba-CV.pdf" className="btn btn-primary mt-8">
              <LuDownload aria-hidden="true" size={18} /> Download my CV
            </a>
          )}
        </div>
        <div className="reveal">
          <Portrait sizes="(min-width: 1100px) 400px, 92vw" className="aspect-[4/3] rounded-t-3xl" imageClassName="object-[50%_0%]" />
          <dl className="rounded-b-3xl bg-raised px-6 py-3 sm:px-7">
            {about.facts.map(({ label, value }) => (
              <div key={label} className="grid gap-x-4 border-b border-line py-3.5 last:border-0 sm:grid-cols-[8.5rem_1fr]">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
