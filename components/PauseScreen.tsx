"use client";

import React from "react";
import { X } from "lucide-react";
import ThreeBand from "@/components/ThreeBand";
import FitText from "@/components/FitText";
import ActionRow from "@/components/ActionRow";
import InstallRow from "@/components/InstallRow";

interface PauseScreenProps {
  /** Wer dran, Pack, Runde. Fehlt, solange geladen wird */
  info?: string | null;
  /** Nebenaktionen des Spiels, über „Als App installieren“ und „Spiel beenden“ */
  actions: React.ReactNode;
  resumeHref: string;
  onEnd: () => void;
}

/** Pause: Info oben, Nebenaktionen als Zeilen unten. Das Spiel bleibt gespeichert. */
export default function PauseScreen({
  info,
  actions,
  resumeHref,
  onEnd,
}: PauseScreenProps) {
  return (
    <ThreeBand
      screen="pause"
      back={{ label: "Zurück ins Spiel", href: resumeHref }}
      title="Pause"
      top={
        <div className="sd-big" data-slot="content">
          <div className="sd-grp">
            <FitText className="sd-t sd-sh">Pause</FitText>
            <div className="sd-s">
              {info && (
                <>
                  {info}
                  <br />
                </>
              )}
              Das Spiel bleibt gespeichert
            </div>
          </div>
        </div>
      }
      bottom={
        <div className="sd-inner is-center">
          {actions}
          <InstallRow />
          <ActionRow
            icon={<X strokeWidth={2.6} aria-hidden />}
            label="Spiel beenden"
            onClick={onEnd}
            danger
          />
        </div>
      }
      next={{ label: "Weiterspielen", href: resumeHref }}
    />
  );
}
