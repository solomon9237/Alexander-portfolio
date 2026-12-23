import { useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { projects } from "./content";
import { RootContext, usePaths } from "./lib/root";
import { ProjectPage } from "./ProjectPage";
import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Skills } from "./sections/Skills";

/** "home", "404" or a project slug. */
export interface PageProps {
  page: string;
  root: string;
}

function Home() {
  // An object, so choosing the same service twice still fills the form again.
  const [chosenService, setChosenService] = useState({ title: "" });
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Services onChoose={(title) => setChosenService({ title })} />
      <Journey />
      <Contact chosenService={chosenService} />
    </>
  );
}

function NotFound() {
  const { root } = usePaths();
  return (
    <section className="wrap grid min-h-[80svh] content-center justify-items-start pt-16">
      <h1 className="h2">This page doesn’t exist</h1>
      <p className="lead">The link may be old or mistyped.</p>
      <a href={root} className="btn btn-primary mt-7">Go to the home page</a>
    </section>
  );
}

export function App({ page, root }: PageProps) {
  const project = projects.find(({ slug }) => slug === page);
  return (
    <RootContext.Provider value={root}>
      <div className="site-bg" aria-hidden="true" />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>{page === "home" ? <Home /> : project ? <ProjectPage project={project} /> : <NotFound />}</main>
      <Footer />
    </RootContext.Provider>
  );
}
