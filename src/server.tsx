import { renderToString } from "react-dom/server";
import { App, type PageProps } from "./App";
import { person, projects, socials } from "./content";

export { web3formsKey } from "./lib/site";
export { person, projects, socials };
export const render = (props: PageProps) => renderToString(<App {...props} />);
