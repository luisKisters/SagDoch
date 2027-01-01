"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Layers } from "lucide-react";
import ActionRow from "@/components/ActionRow";
import PauseScreen from "@/components/PauseScreen";
import { endNeverSession, getNeverSession } from "@/lib/never-game";

/** Pause für „Ich hab noch nie“. */
export default function NeverPausePage() {
  const router = useRouter();
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    const s = getNeverSession();
    if (!s.playing) {
      router.replace("/spielen");
      return;
    }
    setInfo(`${s.pack_name} · Spruch ${s.count}`);
  }, [router]);

  return (
    <PauseScreen
      info={info}
      resumeHref="/noch-nie"
      onEnd={() => {
        endNeverSession();
        router.push("/spielen");
      }}
      actions={
        <ActionRow
          icon={<Layers strokeWidth={2.2} aria-hidden />}
          label="Pack wechseln"
          href="/noch-nie/packs?from=pause"
        />
      }
    />
  );
}
