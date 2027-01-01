import { getGameSession, hasResumableGame } from "./db";

/**
 * Spielstand für „Ich hab noch nie“. Eigener Eintrag neben dem von Wahrheit oder Pflicht
 * (siehe lib/db.ts), damit ein Spiel das andere nicht überschreibt.
 */
export interface NeverSession {
  playing: boolean;
  pack_name: string;
  /** Aktueller Spruch, damit Neuladen und Pause ihn nicht wechseln */
  statement: string | null;
  /** Der wievielte Spruch gerade zu sehen ist, ab 1 */
  count: number;
  updated_at: number;
}

const KEY = "sagdoch.never.v1";

const EMPTY: NeverSession = {
  playing: false,
  pack_name: "",
  statement: null,
  count: 0,
  updated_at: 0,
};

/** Letzter Stand, falls der Browser das Speichern verweigert. Hält bis zum Neuladen. */
let unsaved: NeverSession | null = null;

export function getNeverSession(): NeverSession {
  if (typeof window === "undefined") return { ...EMPTY };
  if (unsaved) return { ...unsaved };
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : { ...EMPTY };
  } catch {
    return { ...EMPTY };
  }
}

export function saveNeverSession(patch: Partial<NeverSession>): NeverSession {
  const next: NeverSession = {
    ...getNeverSession(),
    ...patch,
    updated_at: Date.now(),
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    unsaved = null;
  } catch (error) {
    unsaved = next;
    console.error("Could not save never session:", error);
  }
  return next;
}

/** Beendet das Spiel. Die Pack-Wahl bleibt als Vorauswahl. */
export function endNeverSession(): void {
  saveNeverSession({ playing: false, statement: null, count: 0 });
}

/** Wohin „Weiterspielen“ führt: das zuletzt gespielte offene Spiel, sonst null. */
export function resumeHref(): string | null {
  const never = getNeverSession();
  if (!hasResumableGame()) return never.playing ? "/noch-nie" : null;
  return never.playing && never.updated_at > getGameSession().updated_at
    ? "/noch-nie"
    : "/play";
}
