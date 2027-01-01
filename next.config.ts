import { randomUUID } from "node:crypto";
import { readdirSync } from "node:fs";
import withSerwistInit from "@serwist/next";
import { buildContent, writeContent } from "./scripts/content";

// Content-Build: data/*.csv → public/data/content.json, plus die Content-Version im Bundle.
// Läuft bei `next dev` und `next build`. `next start` braucht es nicht (nur Auslieferung).
// Fehler im Inhalt (unbekanntes Pack, kaputter Platzhalter, ...) lassen den Build scheitern.
const isServe = process.argv.includes("start");
let contentVersion = "";
if (!isServe) {
  const { content, errors, warnings } = buildContent();
  warnings.forEach((w) => console.warn(`[content] ${w}`));
  if (errors.length > 0) {
    throw new Error(`[content] Inhalt ungültig:\n  ${errors.join("\n  ")}`);
  }
  contentVersion = writeContent(content);
}

// Alle Spielscreens (app/**/page.tsx ohne Landingpage) kommen beim ersten Besuch in den Precache.
// Sonst sind offline nur die Screens da, die schon einmal online geöffnet waren.
const gamePages = readdirSync("app", { recursive: true, encoding: "utf-8" })
  .map((file) => `/${file.replaceAll("\\", "/")}`)
  .filter((file) => file.endsWith("/page.tsx") && !file.startsWith("/(landing)/"))
  .map((file) => file.slice(0, -"/page.tsx".length));

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  cacheOnNavigation: true,
  // Das Spiel läuft offline. Ein Neuladen, sobald das Netz zurück ist, würde nur mitten im Zug stören.
  reloadOnOnline: false,
  // Nur das, was die App offline braucht. Die Screenshots (2 MB, nur für den Install-Dialog im Manifest)
  // und Template-SVGs sollen beim ersten Start nicht gegen Fragen und App-Code um Bandbreite konkurrieren.
  globPublicPatterns: ["data/**/*", "icons/**/*", "manifest.json", "favicon.ico"],
  // Neue Revision pro Build, weil das HTML auf die Dateinamen genau dieses Builds zeigt.
  // Nicht über additionalPrecacheEntries: das würde globPublicPatterns abschalten.
  manifestTransforms: [
    (entries) => ({
      manifest: [
        ...entries,
        ...gamePages.map((url) => ({ url, revision: randomUUID(), size: 0 })),
      ],
      warnings: [],
    }),
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: contentVersion ? { NEXT_PUBLIC_CONTENT_VERSION: contentVersion } : {},
};

export default withSerwist(nextConfig);
