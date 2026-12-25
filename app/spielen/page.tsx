"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import ThreeBand from "@/components/ThreeBand";
import FitText from "@/components/FitText";
import { resumeHref } from "@/lib/never-game";
import { markPlayed } from "@/lib/played";

/** Start: Wahrheit oder Pflicht oben, „Ich hab noch nie“ unten, beide tippbar. */
export default function StartScreen() {
  const [resume, setResume] = useState<string | null>(null);
  // Im Browser führt Zurück zur Landingpage. In der installierten App gibt es kein Zurück.
  const [inBrowser, setInBrowser] = useState(false);

  useEffect(() => {
    setResume(resumeHref());
    markPlayed();
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInBrowser(!standalone);
  }, []);

  return (
    <ThreeBand
      screen="home"
      back={inBrowser ? { href: "/willkommen", label: "Über SagDoch" } : null}
      title="SagDoch"
      top={
        <Link
          href="/setup/players"
          className="sd-big sd-tap"
          data-slot="option"
          aria-label="Wahrheit oder Pflicht spielen"
        >
          <FitText className="sd-t sd-sh">
            Wahrheit
            <br />
            oder
            <br />
            Pflicht
          </FitText>
        </Link>
      }
      bottom={
        <Link
          href="/noch-nie/packs"
          className="sd-big sd-tap"
          data-slot="option"
          aria-label="Ich hab noch nie spielen"
        >
          <FitText className="sd-t">
            Ich hab
            <br />
            noch nie
          </FitText>
        </Link>
      }
      next={
        resume
          ? { label: "Weiterspielen", href: resume }
          : { label: "Spielen", href: "/setup/players" }
      }
    />
  );
}
