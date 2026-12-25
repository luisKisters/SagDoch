"use client";

import React from "react";
import ThreeBand, { BackProps } from "@/components/ThreeBand";
import ScrollList from "@/components/ScrollList";
import FitText from "@/components/FitText";
import PackCard, { PackPills } from "@/components/PackCard";
import type { Pack } from "@/lib/db";

interface PackScreenProps {
  packs: Pack[];
  loaded: boolean;
  /** Name des gewählten Packs */
  selected: string | null;
  onSelect: (pack: Pack) => void;
  onStart: () => void;
  back: BackProps;
  /** „Wahrheit & Pflicht“ usw. auf den Karten. Bei „Ich hab noch nie“ ohne Bedeutung */
  showType?: boolean;
  toast?: string | null;
  /** Weitere Zeilen unter den Packs */
  children?: React.ReactNode;
  watch?: unknown;
}

/** Packs: oben groß das gewählte Pack mit Beschreibung, unten die Liste in Mint. */
export default function PackScreen({
  packs,
  loaded,
  selected,
  onSelect,
  onStart,
  back,
  showType = true,
  toast,
  children,
  watch,
}: PackScreenProps) {
  const current = packs.find((p) => p.name === selected) ?? null;

  return (
    <ThreeBand
      screen="packs"
      back={back}
      title="Pack wählen"
      toast={toast}
      top={
        current ? (
          <div className="sd-big" data-slot="content">
            <div className="sd-grp" key={current.name}>
              <FitText
                className="sd-t sd-sh sd-swap-scale"
                style={{ fontSize: "clamp(30px, 8vw, 48px)" }}
              >
                {current.name}
              </FitText>
              <div className="sd-s" style={{ maxWidth: 420, opacity: 0.9 }}>
                {current.description}
              </div>
              <div style={{ marginTop: 12 }}>
                <PackPills pack={current} showType={showType} />
              </div>
            </div>
          </div>
        ) : (
          <div className="sd-big">
            <div className="sd-s">
              {loaded ? "Keine Packs gefunden" : "Lade…"}
            </div>
          </div>
        )
      }
      bottom={
        <ScrollList data-slot="option" style={{ paddingTop: 16 }} watch={watch}>
          {packs.map((p) => (
            <PackCard
              key={p.id}
              pack={p}
              selected={p.name === selected}
              onSelect={() => onSelect(p)}
              showType={showType}
            />
          ))}
          {children}
        </ScrollList>
      }
      next={{ label: "Los", onClick: onStart, disabled: !current }}
    />
  );
}
