import { hydrateRoot } from "react-dom/client";
import { App, type PageProps } from "./App";

const container = document.getElementById("root");
const data = document.getElementById("page-data")?.textContent;
if (container && data) hydrateRoot(container, <App {...(JSON.parse(data) as PageProps)} />);
