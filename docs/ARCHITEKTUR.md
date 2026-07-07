# Technische Architektur

## Leitentscheidungen

### A1: Vanilla HTML/CSS/JS ohne Build-Schritt
**Entscheidung:** Kein Framework, kein Bundler, keine Abhängigkeiten.
**Begründung:** Die härteste Anforderung ist „offline lauffähig ohne Server". Ein Doppelklick auf `index.html` (also das `file://`-Protokoll) muss reichen. Das schließt praktisch alle Build-Toolchains als Pflicht aus und macht das Repo maximal zugänglich für Beitragende (auch Lehrkräfte/Eltern ohne Node-Umgebung). Bei der Projektgröße (eine Seite, ~6 Ansichten) kostet Vanilla-JS keine nennenswerte Entwicklungsgeschwindigkeit.

### A2: Inhalte als globales JS-Datenobjekt statt JSON + fetch
**Entscheidung:** Alle Lerninhalte liegen deklarativ in `content/modules.js` und registrieren sich als `window.IFS_CONTENT`. Kein `fetch()`, keine ES-Module.
**Begründung:** `fetch()` und `<script type="module">` scheitern unter `file://` an CORS-Beschränkungen (v.a. Chrome/Edge). Klassische `<script>`-Tags funktionieren überall. Nebeneffekt: Inhalte bleiben trotzdem streng von der Engine getrennt – eine neue Etappe ist ein neues Objekt im Array, ohne dass Engine-Code angefasst wird.

### A3: Fortschritt in `localStorage`
**Entscheidung:** Ein einziger versionierter Schlüssel (`internet-fuehrerschein.v1`) mit dem kompletten Profil (Name, Avatar, erledigte Etappen, Schritt-Fortschritt, gesammelte Regeln, Prüfungsstatus).
**Begründung:** Kein Backend erlaubt, Datenschutz par excellence (nichts verlässt das Gerät – passend zum Lerninhalt!). Versionierter Schlüssel erlaubt spätere Migrationen. Grenze: Fortschritt ist an Browser+Gerät gebunden; das ist für den Anwendungsfall (ein Familiengerät) akzeptabel und in der Eltern-Ecke dokumentiert.

### A4: Eine Seite, zustandsbasiertes Rendering
**Entscheidung:** `index.html` enthält nur einen leeren `#app`-Container. `js/app.js` rendert Ansichten (Setup, Lernstraße, Etappen-Player, Prüfung, Urkunde, Eltern-Ecke) als Funktion des Zustands neu.
**Begründung:** Ein Mini-„State → render()"-Muster reicht völlig, bleibt ohne Framework lesbar und testbar. Kein Router nötig; die Ansicht steckt in einer Zustandsvariable.

### A5: Urkunde über CSS-Print
**Entscheidung:** Die Urkunde ist eine normale Ansicht; `@media print` blendet alles außer ihr aus. Drucken = `window.print()`.
**Begründung:** Kein PDF-Generator nötig, funktioniert offline, Eltern können „als PDF speichern" im Druckdialog nutzen.

### A6: GitHub Pages als Deployment-Ziel
Da alles statisch ist, genügt: Repo pushen → Pages auf den `main`-Branch zeigen lassen. Keine Actions, kein Build. Die App funktioniert identisch über `file://`, lokalen Webserver und Pages.

## Projektstruktur

```
internet-fuehrerschein/
├── index.html            # Einstieg, lädt Inhalte + Engine
├── css/
│   └── style.css         # Gestaltung inkl. Druck-Layout der Urkunde
├── js/
│   ├── storage.js        # Laden/Speichern/Zurücksetzen des Profils (localStorage)
│   └── app.js            # Rendering-Engine: Ansichten + Schritt-Typen
├── content/
│   └── modules.js        # ALLE Lerninhalte, rein deklarativ (window.IFS_CONTENT)
├── docs/
│   ├── KONZEPT.md        # Didaktisches Konzept
│   └── ARCHITEKTUR.md    # Diese Datei
└── README.md
```

## Datenmodell der Inhalte (`content/modules.js`)

```js
window.IFS_CONTENT = {
  mascot:  { name, emoji },
  avatars: [ '🦁', '🐼', … ],          // Auswahl beim Start
  modules: [ {                          // 11 Lern-Etappen
    id, title, icon, goal,              // goal = Untertitel auf der Lernstraße
    badge: { name, emoji },
    parentInfo,                         // Text für die Eltern-Ecke
    steps: [ /* Schritte, siehe unten */ ]
  } ],
  exam: { title, icon, pass, questions: [ /* quiz-Schritte */ ] }
};
```

### Schritt-Typen (Engine in `app.js`, Daten in `modules.js`)

| Typ | Zweck | Felder |
|-----|-------|--------|
| `info` | Erklärtext von Fino, optional Eltern-Tipp | `title?, text, tip?` |
| `quiz` | Einfachauswahl mit Erklärung | `question, options:[{text, correct?}], explain` |
| `truefalse` | Mehrere Stimmt/Stimmt-nicht-Aussagen | `title?, statements:[{text, answer, explain}]` |
| `sort` | Aussagen zwei Kategorien zuordnen | `title, bucketA, bucketB, items:[{text, bucket, explain?}]` |
| `scenario` | Chat-Situation mit Entscheidungsfrage | `title?, chat:[{from,text}], question, options:[{text, verdict:'good'/'ok'/'bad', feedback}]` |
| `together` | Gemeinsam-Aufgabe ohne Bildschirm | `title, text, checklist?` |
| `rule` | Goldene Regel für die Schatzkiste | `rule, text` |

Ein neuer Schritt-Typ = eine neue Render-Funktion in `app.js` (Schnittstelle: Schritt-Objekt rein, HTML + Verdrahtung raus, `Weiter`-Freigabe über Callback).

### Profil (`localStorage`)

```js
{ name, avatar,
  completed: { [moduleId]: true },      // erledigte Etappen
  progress:  { [moduleId]: stepIndex }, // Wiedereinstieg mitten in einer Etappe
  rules: [ 'Regeltext', … ],            // Schatzkiste
  examPassed: bool, examBest: number,
  unlockAll: bool }                     // Eltern-Ecke: Reihenfolge-Sperre aus
```

## Bewusste Grenzen & spätere Ausbaustufen

- **PWA/Service-Worker:** würde „Installieren aufs Tablet" + garantierte Offline-Caches bringen, funktioniert aber nicht unter `file://`. Nachrüstbar, sobald GitHub Pages das primäre Verteilformat ist (additiv: `manifest.json` + `sw.js`, Rest bleibt unberührt).
- **Kein Test-Framework:** Die Engine ist klein; bei Wachstum wäre der erste Schritt, die reinen Funktionen (Fortschrittslogik, Prüfungsauswertung) in ein eigenes Modul zu ziehen und mit Node-`assert` zu testen.
- **Barrierefreiheit:** Grundlagen enthalten (semantische Buttons, Kontraste, große Klickflächen, `lang="de"`); Vorlesefunktion und vollständige Screenreader-Durchgänge stehen als Ausbaustufe im Konzept.
