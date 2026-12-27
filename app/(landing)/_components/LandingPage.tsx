import Band from "./Band";
import FactRows from "./FactRows";
import InstallCard from "./InstallCard";
import InstallShortcut, { InstallBar } from "./InstallShortcut";
import PackList from "./PackList";
import PlayButton from "./PlayButton";
import SampleTasks from "./SampleTasks";
import s from "./landing.module.css";
import { getLandingData } from "../_lib/content";

export default async function LandingPage() {
  const { packs, questionCount } = await getLandingData();
  // 861 -> „Über 850“, bleibt wahr, auch wenn ein paar Fragen wegfallen.
  const rounded = Math.floor(questionCount / 50) * 50;

  return (
    <main className={s.page}>
      <Band tone="pink" className={s.hero}>
        <div className={s.enter}>
          <h1 className={s.h1}>SagDoch</h1>
          <p className={s.lead}>
            Wahrheit oder Pflicht und Ich hab noch nie fürs Handy. Spiel wählen,
            Pack wählen, losspielen.
          </p>
          <SampleTasks />
        </div>
      </Band>

      <Band tone="night" className={s.cta} id="start">
        <PlayButton />
        <InstallShortcut />
        <p className={s.ctaNote}>Kostenlos. Ohne Anmeldung. Kein Store nötig.</p>
      </Band>

      <Band tone="night" label="Installieren" id="installieren" className={s.installBand}>
        <InstallCard />
      </Band>

      <Band tone="mint" label="Was ist SagDoch">
        <h2 className={s.h2}>Was ist SagDoch?</h2>
        <p className={s.sectionNote}>
          Ein Partyspiel im Browser. Bei Wahrheit oder Pflicht sagt die App, wer
          dran ist und was kommt. Bei Ich hab noch nie zeigt sie einen Satz, und
          wer es schon mal gemacht hat, gibt es zu. Mehr braucht es nicht.
        </p>
        <FactRows />
      </Band>

      <Band tone="pink" label="Packs">
        <h2 className={s.h2}>Die Packs</h2>
        <p className={s.sectionNote}>
          Über {rounded} Fragen und Sprüche in {packs.length} Packs. Du wählst
          vor jeder Runde.
        </p>
        <PackList packs={packs} />
      </Band>

      <Band tone="mint" label="Spielen" id="ende">
        <PlayButton />
      </Band>
      <InstallBar />
    </main>
  );
}
