import { renderToString } from "react-dom/server";
import { App, type PageProps } from "./App";
import { person, projects, socials } from "./content";

export { person, projects, socials };
export const render = (props: PageProps) => renderToString(<App {...props} />);
