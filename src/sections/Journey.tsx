import { journey } from "../content";

export function Journey() {
  return (
    <section id="journey" className="section band-soft">
      <div className="wrap">
        <h2 className="h2 reveal">My Journey in Technology</h2>
        <p className="lead reveal">I’m early in my career and growing steadily. These are the areas I keep developing.</p>
        <ul className="mt-10">
          {journey.map(({ title, text }) => (
            <li key={title} className="reveal grid gap-2 border-t border-line py-6 nav:grid-cols-[1fr_1.4fr] nav:items-baseline">
              <h3 className="font-display text-2xl text-ink sm:text-[30px]">{title}</h3>
              <p className="max-w-[60ch] text-lg text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
