import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const origin = "https://golaw.co.ke";
const base = process.env.FIGMA_PUBLIC_URL ? `${process.env.FIGMA_PUBLIC_URL}/` : "/";
const indexable = process.env.SITE_INDEXABLE === "1";
const output = "dist";
const temp = await mkdtemp(join(process.cwd(), ".render-"));
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const tag = (type, key, content) => `<meta ${type}="${key}" content="${escape(content)}" />`;

try {
  process.env.NODE_ENV = "production";
  await build();
  await build({
    configFile: false,
    base,
    plugins: [react()],
    build: { ssr: "src/entry-static.tsx", outDir: temp, emptyOutDir: true, minify: false },
  });
  const { firm, legacyRedirects, pageMeta, pages, renderPage } = await import(
    pathToFileURL(join(temp, "entry-static.js")).href
  );
  const shell = await readFile(join(output, "index.html"), "utf8");

  for (const path of [...pages.map((page) => page.path), "/404/"]) {
    const { title, description, found } = pageMeta(path);
    const canonical = `${origin}${path}`;
    const image = `${origin}/images/hero-1536.webp`;
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "LegalService",
      name: firm.name,
      url: origin,
      image,
      telephone: firm.phones[0].href.slice(4),
      email: firm.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: firm.address[0],
        addressLocality: "Mombasa",
        addressCountry: "KE",
      },
    };
    const metadata = [
      tag("name", "description", description),
      tag("name", "robots", indexable && found ? "index, follow" : "noindex, nofollow"),
      ...(found ? [`<link rel="canonical" href="${escape(canonical)}" />`] : []),
      tag("property", "og:title", title),
      tag("property", "og:description", description),
      tag(
        "property",
        "og:type",
        path.startsWith("/insights/") && path !== "/insights/" ? "article" : "website",
      ),
      tag("property", "og:locale", "en_KE"),
      ...(found ? [tag("property", "og:url", canonical), tag("property", "og:image", image)] : []),
      ...(path === "/"
        ? [
            `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`,
          ]
        : []),
    ].join("\n    ");
    // Vite's Make template adds its own site-wide metadata; only emit route-specific tags in the static pages.
    const html = shell
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(/^\s*<meta (?:name="(?:description|robots)"|property="og:[^"]+")[^>]*>\s*$/gm, "")
      .replace("<!-- site:metadata -->", () => metadata)
      .replace('<div id="root"></div>', () => `<div id="root">${renderPage(path)}</div>`);
    const directory = found ? join(output, path) : output;
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, found ? "index.html" : "404.html"), html);
  }

  const urls = pages
    .map(({ path }) => `  <url><loc>${escape(origin + path)}</loc></url>`)
    .join("\n");
  await writeFile(
    join(output, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await writeFile(
    join(output, "robots.txt"),
    indexable
      ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
      : "User-agent: *\nDisallow: /\n",
  );
  await writeFile(
    join(output, "_redirects"),
    Object.entries(legacyRedirects)
      .map(([from, to]) => `${from} ${to} 301`)
      .join("\n") + "\n",
  );
  console.log(`Rendered ${pages.length} pages and a 404 page.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
