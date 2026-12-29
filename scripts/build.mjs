import { build } from "esbuild";
import { argv } from "node:process";
import { cp, readFile, rm, writeFile } from "node:fs/promises";

// `node scripts/build.mjs firefox` writes dist-firefox; without an argument, dist for Chrome and Edge.
const firefox = argv[2] === "firefox";
const out = firefox ? "dist-firefox" : "dist";
await rm(out, { recursive: true, force: true });
await build({
  entryPoints: {
    background: "src/background.ts",
    content: "src/content/index.ts",
    panel: "src/panel/main.tsx",
  },
  outdir: out,
  bundle: true,
  format: "iife",
  target: firefox ? "firefox140" : "chrome124",
  // Only the `browser` namespace is promise-based in every Firefox API used here.
  ...(firefox ? { define: { chrome: "browser" } } : {}),
  jsx: "automatic",
  jsxImportSource: "preact",
  legalComments: "none",
  logLevel: "warning",
});

async function writeManifest() {
  const manifest = JSON.parse(await readFile("src/manifest.json", "utf8"));
  if (firefox) {
    const { side_panel, background } = manifest;
    Object.assign(manifest, {
      permissions: manifest.permissions.filter((p) => p !== "sidePanel"),
      background: { scripts: [background.service_worker] },
      sidebar_action: {
        default_panel: side_panel.default_path,
        default_title: manifest.short_name,
        default_icon: manifest.action.default_icon,
        open_at_install: false,
      },
      browser_specific_settings: {
        gecko: { id: "unrendered@missiongrowth.io", strict_min_version: "140.0", data_collection_permissions: { required: ["none"] } },
      },
    });
    delete manifest.side_panel;
    delete manifest.minimum_chrome_version;
  }
  await writeFile(`${out}/manifest.json`, `${JSON.stringify(manifest, null, 2)}\n`);
}

const fonts = "node_modules/geist/dist/fonts";
await Promise.all([
  cp(`${fonts}/geist-sans/Geist-Variable.woff2`, `${out}/fonts/Geist-Variable.woff2`),
  cp(`${fonts}/geist-mono/GeistMono-Variable.woff2`, `${out}/fonts/GeistMono-Variable.woff2`),
  // The SIL Open Font License requires the licence to travel with the fonts.
  cp("node_modules/geist/LICENSE.txt", `${out}/fonts/OFL.txt`),
  cp("LICENSE", `${out}/LICENSE`),
  // Bundled MIT and Apache-2.0 code requires its notices in every copy (legalComments is "none").
  cp("THIRD_PARTY_NOTICES.md", `${out}/THIRD_PARTY_NOTICES.md`),
  writeManifest(),
  ...[16, 32, 48, 128].map((size) => cp(`src/icons/icon-${size}.png`, `${out}/icons/icon-${size}.png`)),
  cp("src/icons/mission-growth.svg", `${out}/icons/mission-growth.svg`),
  cp("src/panel/index.html", `${out}/panel.html`),
  cp("src/panel/panel.css", `${out}/panel.css`),
]);
