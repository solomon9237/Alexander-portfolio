import { createContext, useContext } from "react";

/** Path from the current page back to the site root: "./" or "../../". */
export const RootContext = createContext("./");

export function usePaths() {
  const root = useContext(RootContext);
  return {
    root,
    file: (path: string) => root + path,
    section: (id: string) => (root === "./" ? `#${id}` : `${root}#${id}`),
    project: (slug: string) => `${root}projects/${slug}/`,
  };
}
