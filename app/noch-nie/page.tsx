"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ThreeBand from "@/components/ThreeBand";
import FitText from "@/components/FitText";
import {
  NeverSession,
  getNeverSession,
  saveNeverSession,
} from "@/lib/never-game";
import { getNextStatement, splitStatement } from "@/lib/task";

/** „Ich hab noch nie“: Spruch oben, Regel unten, Weiter = nächster Spruch. */
export default function NeverPage() {
  const router = useRouter();
  const [game, setGame] = useState<NeverSession | null>(null);
  const [fresh, setFresh] = useState(false); // animiert einen neuen Spruch
  const [toast, setToast] = useState<string | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    const s = getNeverSession();
    if (!s.playing || !s.statement) {
      router.replace("/noch-nie/packs");
      return;
    }
    setGame(saveNeverSession({})); // auch mit Zurück geöffnet ist es das zuletzt gespielte Spiel
  }, [router]);

  const next = async () => {
    if (!game || busy.current) return;
    busy.current = true;
    try {
      const statement = await getNextStatement(game.pack_name);
      if (!statement) throw new Error(`Keine Sprüche in ${game.pack_name}`);
      setGame(saveNeverSession({ statement, count: game.count + 1 }));
      setFresh(true);
    } catch (error) {
      console.error("Error drawing statement:", error);
      setToast("Das hat nicht geklappt");
      setTimeout(() => setToast(null), 1700);
    } finally {
      busy.current = false;
    }
  };

  const { head, rest } = splitStatement(game?.statement ?? "");

  return (
    <ThreeBand
      screen="never"
      back={{ label: "Pause", icon: "pause", href: "/noch-nie/pause" }}
      title={game?.pack_name ?? ""}
      toast={toast}
      top={
        <div className="sd-q" data-slot="content" aria-live="polite">
          {game && (
            <div
              key={game.count}
              className={`sd-grp${fresh ? " sd-swap" : ""}`}
              style={{ alignItems: "stretch" }}
            >
              <FitText className="sd-q-lab sd-sh">{head}</FitText>
              <div className={`sd-q-txt sd-sh${rest.length > 110 ? " is-long" : ""}`}>
                {rest}
              </div>
            </div>
          )}
        </div>
      }
      bottom={
        <div className="sd-big" data-slot="hint">
          <div className="sd-grp">
            <FitText className="sd-t">Sag doch!</FitText>
            <div className="sd-s">
              Wer es schon mal gemacht hat, nimmt einen Finger runter.
            </div>
            {game && (
              <div className="sd-hint" style={{ marginTop: 14 }}>
                {game.pack_name} · Spruch {game.count}
              </div>
            )}
          </div>
        </div>
      }
      next={{ label: "Weiter", onClick: next, disabled: !game }}
    />
  );
}
