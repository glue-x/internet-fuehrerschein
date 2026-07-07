# Internet-Führerschein 🦊

Eine **offline-fähige Lernanwendung**, mit der Eltern und Erziehungsberechtigte gemeinsam mit ihrem Kind (ab ca. 7 Jahren) Medienkompetenz erarbeiten – als „Führerschein“, der Voraussetzung für das erste eigene Smartphone oder die erste Smartwatch sein kann.

**11 Etappen + große Prüfung**, begleitet von *Fino dem Fuchs*: von „Was ist eigentlich Software?“ über Passwörter, Datenschutz, Fremde im Netz und den Stopp-Plan bei fiesen Nachrichten bis zu gemeinsamen Familien-Medienregeln. Zum Abschluss gibt es eine **druckbare Urkunde**.

## Sofort loslegen

Kein Server, keine Installation, kein Internet nötig:

1. Repository herunterladen (oder klonen)
2. **Doppelklick auf `index.html`** – fertig!

Alternativ mit lokalem Webserver (`npx serve`, `python -m http.server`, …) oder gehostet über **GitHub Pages**: Repo pushen → *Settings → Pages → Deploy from branch → `main`*. Es ist kein Build-Schritt nötig.

## Das Wichtigste in Kürze

- 🧭 **Lernstraße** mit 12 Stationen, die nacheinander freigeschaltet werden (in der Eltern-Ecke abschaltbar)
- 🎮 **Interaktiv statt Lesestoff:** Quiz, Stimmt/Stimmt-nicht, Sortieraufgaben, Chat-Szenarien („Was würdest du tun?“)
- 🤝 **Gemeinsam-Aufgaben** in jeder Etappe holen das Lernen in die echte Welt (Router-Suche, Kamera abkleben, Rollenspiel, Familienregeln)
- 📜 **Goldene Regeln** werden in einer Schatzkiste gesammelt und in der Prüfung wiederholt
- 🏅 **Abzeichen** pro Etappe, 🏆 **Prüfung** (12 Fragen, beliebig wiederholbar), 🎓 **druckbare Urkunde**
- 👨‍👩‍👧 **Eltern-Ecke** mit didaktischen Hinweisen je Etappe und weiterführenden Angeboten (klicksafe, Internet-ABC, Nummer gegen Kummer)
- 🔒 **Datenschutz konsequent:** kein Backend, keine Cookies von Dritten, keine Übertragung – der Fortschritt liegt ausschließlich im `localStorage` des Browsers. Die App lebt vor, was sie lehrt.

## Dokumentation

| Dokument | Inhalt |
|---|---|
| [docs/KONZEPT.md](docs/KONZEPT.md) | Didaktisches Konzept: Zielgruppe, roter Faden, Lernziele aller 12 Etappen, Gamification |
| [docs/ARCHITEKTUR.md](docs/ARCHITEKTUR.md) | Technische Entscheidungen, Projektstruktur, Datenmodell, Ausbaustufen |

## Projektstruktur

```
index.html            Einstieg – einfach im Browser öffnen
css/style.css         Gestaltung inkl. Druck-Layout der Urkunde
js/storage.js         Fortschritt speichern (localStorage)
js/app.js             Rendering-Engine (Ansichten + Aufgaben-Typen)
content/modules.js    ALLE Lerninhalte, rein deklarativ
docs/                 Konzept & Architektur
```

## Inhalte erweitern

Alle Texte, Fragen und Szenarien liegen deklarativ in [`content/modules.js`](content/modules.js). Eine neue Etappe ist ein neues Objekt im `modules`-Array – die Lernstraße, Freischaltung, Abzeichen und Fortschrittsanzeige passen sich automatisch an. Die verfügbaren Aufgaben-Typen (`info`, `quiz`, `truefalse`, `sort`, `scenario`, `together`, `rule`) sind in [docs/ARCHITEKTUR.md](docs/ARCHITEKTUR.md) beschrieben.

## Status

Funktionsfähige Basis mit vollständigem Curriculum (12 Etappen, ~80 Lernschritte). Geplante Ausbaustufen (Vorlesefunktion, PWA-Installation, mehrere Profile) sind im [Konzept](docs/KONZEPT.md#7-erweiterungsideen-bewusst-nicht-im-ersten-wurf) beschrieben.
