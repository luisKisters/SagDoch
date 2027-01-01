"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Layers, Users } from "lucide-react";
import ActionRow from "@/components/ActionRow";
import PauseScreen from "@/components/PauseScreen";
import { Player, endGameSession, getAllPlayers, getGameSession } from "@/lib/db";
import { roundOf } from "@/app/_game/game";

/** Pause für Wahrheit oder Pflicht. */
export default function PausePage() {
  const router = useRouter();
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const players: Player[] = await getAllPlayers();
      const s = getGameSession();
      if (!alive) return;
      const cur = players.find((p) => p.id === s.current_player_id);
      if (!s.playing) {
        router.replace("/spielen");
        return;
      }
      setInfo(
        `${cur ? `${cur.name} ist dran · ` : ""}${s.pack_name} · Runde ${roundOf(s.turns_played, players.length)}`
      );
    })().catch(() => router.replace("/spielen"));
    return () => {
      alive = false;
    };
  }, [router]);

  return (
    <PauseScreen
      info={info}
      resumeHref="/play"
      onEnd={() => {
        endGameSession();
        router.push("/spielen");
      }}
      actions={
        <>
          <ActionRow
            icon={<Users strokeWidth={2.2} aria-hidden />}
            label="Spieler ändern"
            href="/setup/players?from=pause"
          />
          <ActionRow
            icon={<Layers strokeWidth={2.2} aria-hidden />}
            label="Pack wechseln"
            href="/setup/packs?from=pause"
          />
        </>
      }
    />
  );
}
