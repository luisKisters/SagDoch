// app/sw.ts
import { defaultCache } from "@serwist/next/worker";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";
import { Serwist } from "serwist";

// This declares the value of `injectionPoint` to TypeScript.
// `injectionPoint` is the string that will be replaced by the
// actual precache manifest. By default, this string is set to
// `"self.__SW_MANIFEST"`.
declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  precacheOptions: {
    // /setup/packs?from=pause ist dieselbe Seite wie /setup/packs
    ignoreURLParametersMatching: [/^from$/, /^utm_/],
  },
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true, // Consider if this is needed for V1 based on app shell strategy
  runtimeCaching: defaultCache, // Start with default caching; customize as needed for V1 assets
  // Offline ist die Landingpage nicht da. Statt der Fehlerseite des Browsers kommt der Startscreen.
  fallbacks: {
    entries: [
      {
        url: "/spielen",
        matcher: ({ request }) => request.destination === "document",
      },
    ],
  },
});

serwist.addEventListeners();
