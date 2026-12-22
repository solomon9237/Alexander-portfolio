import { contactFormKey } from "../content";

/** Values filled in by scripts/build.mjs. */
declare const __PUBLIC_FILES__: string[];
declare const __WEB3FORMS_KEY__: string;

const files = new Set(__PUBLIC_FILES__);

export const web3formsKey = __WEB3FORMS_KEY__ || contactFormKey;

export const hasFile = (path: string) => files.has(path);

/** Finds public/<stem>.webp, .jpg, .jpeg or .png if one was added. */
export const findImage = (stem: string) =>
  ["webp", "jpg", "jpeg", "png"].map((ext) => `${stem}.${ext}`).find(hasFile);

export const CV_FILE = "cv.pdf";
export const hasCv = hasFile(CV_FILE);
export const hasPortrait = hasFile("images/portrait-800.webp");
