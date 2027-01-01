<p align="center"><img src="public/icons/icon.svg" width="96" height="96" alt="SagDoch icon"></p>

# SagDoch – Partyspiele als PWA

![Website Deploy](https://deploy-badge.vercel.app/?url=http%3A%2F%2Fsagdoch.luiskisters.com&name=SagDoch)

SagDoch ist eine Progressive Web App (PWA) mit Partyspielen fürs Handy.

## Was funktioniert

- **Wahrheit oder Pflicht**: Die App wählt, wer dran ist und ob Wahrheit oder Pflicht kommt.
- **Ich hab noch nie**: Die App zeigt einen Satz. Wer es schon gemacht hat, nimmt einen Finger runter. Namen sind dafür nicht nötig.
- **Pause und Weiterspielen**: Das Spiel bleibt gespeichert und lässt sich später fortsetzen.
- **Packs**: Alle Packs sind frei. Es gibt kein Freischalten und keine Werbung. Nur ein verstecktes Event-Pack braucht einen Code.
- **Spieler**: Jede Person hat Gender und Orientierung, damit Fragen mit Zielperson passen.
- **Offline**: Als PWA installierbar, funktioniert ohne Netz.

## Geplant

- **Imposter**: Regeln und Platz auf dem Startscreen sind noch offen.

## Entwicklung

Abhängigkeiten installieren und den Entwicklungsserver starten:

```bash
pnpm install
pnpm dev
```

Dann [http://localhost:3000](http://localhost:3000) im Browser öffnen.

- Startseite des Spiels: `app/spielen/page.tsx`
- Landingpage: `app/(landing)`
- Schrift: [Orbitron](https://fonts.google.com/specimen/Orbitron), geladen über [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- Design-Entscheidungen: `design/LOCKED.md`

## Inhalte

Alle Fragen, Aufgaben und Sprüche stehen in `data/packs.csv` und `data/questions.csv`. Nichts anderes von Hand pflegen. Details zum Ablauf stehen in `scripts/README.md`.

## Befehle

```bash
pnpm dev            # Entwicklungsserver
pnpm build          # Produktions-Build
pnpm content:check  # Inhalte prüfen, ohne zu schreiben
pnpm test:task      # Auswahl der Aufgaben gegen den echten Inhalt testen
pnpm lint           # Lint
```

## Offen

- [ ] Sprache (`lang`) für Packs und Fragen
- [ ] Besseres PWA-Icon

## Ideen

- Vorlesen (TTS)
