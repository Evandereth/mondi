import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { createServer } from "vite";
import { renderSeoHead, SEO_PAGES } from "../src/data/seo.js";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "dist");
const template = await fs.readFile(path.join(outputDirectory, "index.html"), "utf8");
const server = await createServer({
  configFile: path.join(projectRoot, "vite.config.js"),
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");

  for (const [pageKey, page] of Object.entries(SEO_PAGES)) {
    const markup = renderToString(
      createElement(
        StaticRouter,
        { location: page.path },
        createElement(App),
      ),
    );
    const html = template
      .replace(
        /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
        `<!-- SEO_HEAD_START -->\n    ${renderSeoHead(pageKey)}\n    <!-- SEO_HEAD_END -->`,
      )
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const outputPath =
      page.path === "/"
        ? path.join(outputDirectory, "index.html")
        : path.join(outputDirectory, page.path.slice(1), "index.html");

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html);
  }
} finally {
  await server.close();
}
