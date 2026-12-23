/**
 * Builds the whole site into dist/ as plain files.
 *   node scripts/build.mjs           build once
 *   node scripts/build.mjs --serve   build, serve on localhost:3000, rebuild on change
 */
import { build } from "esbuild";
import { compile } from "tailwindcss";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, watch } from "node:fs";
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");
const dist = path.join(root, "dist");
const temp = path.join(root, ".build");
const publicDir = path.join(root, "public");
const require = createRequire(import.meta.url);

if (existsSync(path.join(root, ".env"))) process.loadEnvFile(path.join(root, ".env"));
const siteUrl = (process.env.SITE_URL || "https://solomon9237.github.io/Alexander-portfolio/").replace(/\/*$/, "/");
const formKey = (process.env.WEB3FORMS_ACCESS_KEY || "").trim();

async function listFiles(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries.filter((e) => e.isFile()).map((e) => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join("/"));
}

const hash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 8);
const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

async function buildCss() {
  const css = await readFile(path.join(src, "styles.css"), "utf8");
  const compiler = await compile(css, {
    base: src,
    loadStylesheet: async (id, base) => {
      const file = id === "tailwindcss" ? path.join(path.dirname(require.resolve("tailwindcss/package.json")), "index.css") : path.resolve(base, id);
      return { path: file, base: path.dirname(file), content: await readFile(file, "utf8") };
    },
  });
  // Any word in the source could be a class name; Tailwind ignores the ones that are not.
  const words = new Set();
  for (const file of (await listFiles(src)).filter((f) => /\.tsx?$/.test(f))) {
    for (const word of (await readFile(path.join(src, file), "utf8")).split(/[\s"'`{}<>]+/)) if (word) words.add(word);
  }
  const result = await build({
    stdin: { contents: compiler.build([...words]), loader: "css" },
    minify: true,
    write: false,
    target: ["chrome111", "safari16.4", "firefox128"],
    external: ["*.woff2", "*.webp"],
    bundle: true,
  });
  return result.outputFiles[0].text;
}

function pageHtml({ body, page, base, title, description, url, css, js, index = true, person, socials }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: siteUrl,
    image: `${siteUrl}images/portrait.jpg`,
    description: person.goal,
    affiliation: { "@type": "CollegeOrUniversity", name: "MIVA Open University" },
    sameAs: socials.filter((s) => s.id !== "whatsapp").map((s) => s.href),
  };
  const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
${index ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#071126">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ASU.TECH">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${siteUrl}images/social-card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<link rel="preload" href="${base}fonts/adventor-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}fonts/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}images/background.webp" as="image" type="image/webp">
<link rel="stylesheet" href="${base}${css}">
<script type="module" src="${base}${js}"></script>
${page === "home" ? `<script type="application/ld+json">${json(jsonLd)}</script>` : ""}
</head>
<body>
<div id="root">${body}</div>
<script type="application/json" id="page-data">${json({ page, root: base })}</script>
</body>
</html>
`;
}

async function buildSite() {
  const started = performance.now();
  await rm(dist, { recursive: true, force: true });
  await mkdir(temp, { recursive: true });
  await cp(publicDir, dist, { recursive: true, filter: (file) => path.basename(file) !== ".gitkeep" });

  const shared = {
    bundle: true,
    jsx: "automatic",
    define: {
      __PUBLIC_FILES__: JSON.stringify(await listFiles(publicDir)),
      __WEB3FORMS_KEY__: JSON.stringify(formKey),
      "process.env.NODE_ENV": '"production"',
    },
  };
  const serverFile = path.join(temp, "server.cjs");
  const [client, , css] = await Promise.all([
    build({ ...shared, entryPoints: [path.join(src, "client.tsx")], format: "esm", minify: true, write: false, target: ["chrome111", "safari16.4", "firefox128"] }),
    build({ ...shared, entryPoints: [path.join(src, "server.tsx")], format: "cjs", platform: "node", outfile: serverFile }),
    buildCss(),
  ]);
  const jsText = client.outputFiles[0].text;
  const jsName = `app-${hash(jsText)}.js`;
  const cssName = `styles-${hash(css)}.css`;
  await writeFile(path.join(dist, jsName), jsText);
  await writeFile(path.join(dist, cssName), css);

  delete require.cache[serverFile];
  const { render, person, projects, socials, web3formsKey } = require(serverFile);
  const common = { css: cssName, js: jsName, person, socials };
  const pages = [
    {
      file: "index.html", page: "home", base: "./", url: siteUrl,
      title: `${person.name} | Software Engineering, Cybersecurity and AI`,
      description: "Portfolio of Alexander Solomon Ushahemba, Computer Science student and aspiring software engineer working across cybersecurity, AI and creative technology.",
    },
    ...projects.map((p) => ({
      file: `projects/${p.slug}/index.html`, page: p.slug, base: "../../", url: `${siteUrl}projects/${p.slug}/`,
      title: `${p.name} | ${person.shortName}`, description: p.summary,
    })),
    {
      file: "404.html", page: "404", base: new URL(siteUrl).pathname, url: siteUrl, index: false,
      title: `Page not found | ${person.shortName}`, description: "This page doesn’t exist.",
    },
  ];
  for (const p of pages) {
    const file = path.join(dist, p.file);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, pageHtml({ ...common, ...p, body: render({ page: p.page, root: p.base }) }));
  }
  const urls = pages.filter((p) => p.index !== false).map((p) => `<url><loc>${p.url}</loc></url>`).join("");
  await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`);
  await writeFile(path.join(dist, ".nojekyll"), "");
  await rm(temp, { recursive: true, force: true });
  console.log(`Built ${pages.length} pages in ${Math.round(performance.now() - started)} ms. JS ${Math.round(jsText.length / 1024)} KB, CSS ${Math.round(css.length / 1024)} KB.`);
  console.log(web3formsKey ? "Contact form: email service connected." : "Contact form: no access key, using WhatsApp.");
}

const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".pdf": "application/pdf", ".xml": "application/xml", ".txt": "text/plain" };

function serve(port) {
  createServer(async (req, res) => {
    let file;
    try {
      file = path.join(dist, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (file !== dist && !file.startsWith(dist + path.sep)) {
      res.writeHead(403).end();
      return;
    }
    let status = 200;
    try {
      if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
      await stat(file);
    } catch {
      status = 404;
      file = path.join(dist, "404.html");
    }
    try {
      const body = await readFile(file);
      res.writeHead(status, { "Content-Type": mime[path.extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" }).end(body);
    } catch {
      res.writeHead(503).end("Rebuilding. Refresh in a moment.");
    }
  }).listen(port, "127.0.0.1", () => console.log(`Open http://localhost:${port}`));
}

await buildSite();

if (process.argv.includes("--serve")) {
  serve(Number(process.env.PORT) || 3000);
  let timer;
  let queue = Promise.resolve();
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => (queue = queue.then(buildSite).catch((error) => console.error(error.message))), 120);
  };
  for (const dir of [src, publicDir]) watch(dir, { recursive: true }, rebuild);
}
