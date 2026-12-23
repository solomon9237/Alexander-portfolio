# Alexander Solomon portfolio

Personal portfolio of Alexander Solomon Ushahemba. Built with React, TypeScript, Tailwind CSS and Lucide icons, and published as fast static pages.

## Put it online with GitHub Pages

You can do all of this from a phone.

1. In this repository, open **Settings > Pages**.
2. Under **Source**, choose **GitHub Actions**.
3. Open the **Actions** tab, choose **Build and deploy**, then **Run workflow**.

The site appears at `https://solomon9237.github.io/Alexander-portfolio/`. After that, every commit to `main` updates it.

## Contact form

Messages are emailed through [Web3Forms](https://web3forms.com) using `contactFormKey` in `src/content.ts`. To use a different inbox, create a new key there and replace it. If the key is empty, the form hands the message to WhatsApp instead.

This key is meant to be public. Never put any other secret in this repository.

## Change the content

| To change | Do this |
| --- | --- |
| Any text, skill, service or social link | Edit `src/content.ts` |
| Projects | Copy a block in `projects` in `src/content.ts` and give it a new `slug` |
| Project screenshot | Add it to `public/images/`, then set `image: "file-name.webp"` on the project |
| CV | Upload it as `public/cv.pdf`; the download button appears by itself |
| Certificates | Add an entry to `certifications` in `src/content.ts`, then upload its picture to `public/certificates/`, named after the entry's `id` (`.jpg`, `.png` or `.webp`) |
| Background picture | Replace `public/images/background.webp`, keeping the name |
| Portrait | Replace the `portrait-480`, `portrait-800` and `portrait-1088` files in `public/images/`, keeping the names |

Remove any certificate number you don't want public before uploading.

## Run it on a computer

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, rebuilds when you save
npm run typecheck
npm run build      # writes the finished site to dist/
```

`dist/` also works on Vercel, Netlify or Cloudflare Pages: build command `npm run build`, output folder `dist`, and set `SITE_URL` to your address.

## Folders

```text
src/content.ts    all the words on the site
src/sections/     one file per home page section
src/components/   header, footer, portrait, icons, project artwork
src/lib/          contact form logic and paths
scripts/build.mjs turns everything into static pages
public/           portrait, fonts, icons, CV and certificates
```

Fonts: TeX Gyre Adventor (GUST Font License) and Source Sans 3 (SIL Open Font License).
