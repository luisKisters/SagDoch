"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PackScreen from "@/components/PackScreen";
import DatabaseResetModal from "@/components/DatabaseResetModal";
import { Pack, getNeverPacks } from "@/lib/db";
import { getNeverSession, saveNeverSession } from "@/lib/never-game";
import { getNextStatement } from "@/lib/task";
import { sortPacks } from "@/app/_game/game";
import { useDbGuard } from "@/app/_game/useDbGuard";

/** Pack wählen für „Ich hab noch nie“. Namen braucht das Spiel nicht, darum geht es direkt los. */
function NeverPacksScreen() {
  const router = useRouter();
  const fromPause = useSearchParams().get("from") === "pause";
  const guard = useDbGuard("/noch-nie/packs");

  const [packs, setPacks] = useState<Pack[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!guard.ok) return;
    let alive = true;
    getNeverPacks()
      .then((all) => {
        if (!alive) return;
        const list = sortPacks(all);
        const saved = getNeverSession().pack_name;
        setPacks(list);
        setSelected(
          list.some((p) => p.name === saved) ? saved : list[0]?.name ?? null
        );
      })
      .catch((e) => console.error("Error loading packs:", e))
      .finally(() => alive && setLoaded(true));
    return () => {
      alive = false;
    };
  }, [guard.ok]);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 1700);
  };

  const start = async () => {
    if (!selected || busy.current) return;
    busy.current = true;
    try {
      const session = getNeverSession();
      // Aus der Pause mit demselben Pack: nichts ändern, einfach weiter.
      if (!(fromPause && session.playing && session.pack_name === selected)) {
        const statement = await getNextStatement(selected);
        if (!statement) {
          busy.current = false;
          showToast("In diesem Pack gibt es keine Sprüche");
          return;
        }
        saveNeverSession({
          playing: true,
          pack_name: selected,
          statement,
          count: fromPause && session.playing ? session.count : 1,
        });
      }
      router.push("/noch-nie");
    } catch (error) {
      console.error("Error starting game:", error);
      busy.current = false;
      showToast("Das hat nicht geklappt");
    }
  };

  return (
    <>
      <PackScreen
        packs={packs}
        loaded={loaded}
        selected={selected}
        onSelect={(p) => setSelected(p.name)}
        onStart={start}
        back={{
          label: "Zurück",
          href: fromPause ? "/noch-nie/pause" : "/spielen",
        }}
        showType={false}
        toast={toast}
        watch={packs.length}
      />
      <DatabaseResetModal
        isOpen={guard.needsReset}
        onConfirm={guard.confirmReset}
      />
    </>
  );
}

export default function NeverPacksPage() {
  return (
    <Suspense fallback={null}>
      <NeverPacksScreen />
    </Suspense>
  );
}
