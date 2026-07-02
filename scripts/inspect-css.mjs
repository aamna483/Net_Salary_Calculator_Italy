import fs from "node:fs";
import path from "node:path";

const htmlPath = ".next/server/app/index.html";
const html = fs.readFileSync(htmlPath, "utf8");

const linkStylesheets = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*>/g)];
const styleTags = [...html.matchAll(/<style[^>]*>/g)];

console.log(`Render-blocking <link rel="stylesheet">: ${linkStylesheets.length}`);
linkStylesheets.forEach((m) => console.log(`  ${m[0].slice(0, 120)}...`));

console.log(`Inline <style> tags: ${styleTags.length}`);
console.log(`HTML size: ${(html.length / 1024).toFixed(1)} KiB`);

const cssFiles = [...html.matchAll(/\/_next\/static\/css\/[a-f0-9]+\.css/g)];
const uniqueCss = [...new Set(cssFiles.map((m) => m[0]))];
console.log(`CSS file references in HTML: ${uniqueCss.length}`);

let totalBytes = 0;
const leakMarkers = ["BustaPaga", "CcnlApprenticeship", "legal-content", "form-group"];

for (const href of uniqueCss) {
  const file = path.join(".next", href.replace("/_next/", ""));
  if (!fs.existsSync(file)) continue;
  const css = fs.readFileSync(file, "utf8");
  const size = Buffer.byteLength(css, "utf8");
  totalBytes += size;
  const leaks = leakMarkers.filter((m) => css.includes(m));
  console.log(
    `  ${href} (${(size / 1024).toFixed(1)} KiB)${leaks.length ? ` [leaked: ${leaks.join(", ")}]` : ""}`
  );
}

console.log(`Total linked CSS on homepage: ${(totalBytes / 1024).toFixed(1)} KiB`);

if (styleTags.length > 0) {
  const inline = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)];
  const inlineBytes = inline.reduce((sum, m) => sum + Buffer.byteLength(m[1], "utf8"), 0);
  const leaks = leakMarkers.filter((m) => inline.some((tag) => tag[1].includes(m)));
  console.log(
    `Inline CSS total: ${(inlineBytes / 1024).toFixed(1)} KiB${leaks.length ? ` [leaked: ${leaks.join(", ")}]` : ""}`
  );
  console.log(
    "Warning: experimental.inlineCss inlines app-wide CSS and usually fails the PSI unused-CSS audit."
  );
}
