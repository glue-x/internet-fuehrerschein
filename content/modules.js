// =============================================================
// Internet-Führerschein – ALLE Lerninhalte
// -------------------------------------------------------------
// Diese Datei ist rein deklarativ: Neue Etappen, Fragen oder
// Aufgaben werden hier ergänzt, ohne dass die Engine (js/app.js)
// angefasst werden muss. Schritt-Typen: siehe docs/ARCHITEKTUR.md
// Schreibweise: Kinder werden mit "du" angesprochen, Eltern-Tipps
// (Feld "tip") richten sich an die Begleitperson.
// =============================================================

window.IFS_CONTENT = {

  mascot: { name: 'Fino', emoji: '🦊' },

  avatars: ['🦁', '🐼', '🦄', '🐸', '🐬', '🦖', '🚀', '⚽', '🌈', '🤖', '🐱', '🦉'],

  modules: [

    // ---------------------------------------------------------
    // Etappe 1
    // ---------------------------------------------------------
    {
      id: 'geraete',
      title: 'Deine digitale Welt',
      icon: '🖥️',
      goal: 'Geräte, Software und Apps kennenlernen',
      badge: { name: 'Geräte-Kenner', emoji: '🖥️' },
      parentInfo: 'Einstiegsetappe ohne Gefahrenthemen. Ziel ist gemeinsames Vokabular: Hardware, Software, Betriebssystem, App. Nehmen Sie bei der Geräte-Safari ruhig auch versteckte Computer (Waschmaschine, Auto) dazu – das macht den Begriff greifbar.',
      steps: [
        { type: 'info', title: 'Hallo, ich bin Fino!', text:
          'Schön, dass du da bist! 🦊\n\nErwachsene brauchen einen **Führerschein**, bevor sie Auto fahren dürfen. Sie üben, lernen die Verkehrsregeln und machen eine Prüfung.\n\nGenauso machst du jetzt deinen **Internet-Führerschein**: In 11 Etappen lernst du alles, was du wissen musst, bevor du ein eigenes Handy oder eine Smartwatch bekommst. Am Ende wartet die große Prüfung – und deine Urkunde!',
          tip: 'Planen Sie pro Etappe 10–20 Minuten ein, gern verteilt über mehrere Tage. Der Fortschritt wird automatisch gespeichert.' },
        { type: 'info', title: 'Überall kleine Computer', text:
          'Ein **Smartphone**, ein **Tablet**, ein **Laptop**, eine **Spielkonsole** und eine **Smartwatch** sehen ganz verschieden aus.\n\nAber innen drin sind sie alle gleich: Es sind **Computer**! Sie können rechnen, sich Dinge merken und Bilder zeigen. Sogar in Waschmaschinen und Autos stecken heute kleine Computer.' },
        { type: 'quiz', question: 'Welches von diesen Dingen ist KEIN Computer?',
          options: [
            { text: '📱 Smartphone' },
            { text: '🧸 Kuscheltier', correct: true },
            { text: '⌚ Smartwatch' },
            { text: '🎮 Spielkonsole' }
          ],
          explain: 'Ein Kuscheltier kann nicht rechnen und sich nichts merken. Smartphone, Smartwatch und Spielkonsole sind alle kleine Computer – auch wenn sie ganz unterschiedlich aussehen.' },
        { type: 'info', title: 'Hardware und Software', text:
          'Bei jedem Computer gibt es zwei Sachen:\n\n**Hardware** ist alles, was du **anfassen** kannst: der Bildschirm, die Knöpfe, das Ladekabel.\n\n**Software** sind die **Programme** – die kannst du nicht anfassen. Sie sind wie die Gedanken des Geräts. Ein Spiel, eine Mal-App oder ein Videoprogramm: alles Software.\n\nDas wichtigste Programm heißt **Betriebssystem** – es ist der Chef, der das ganze Gerät steuert. Vielleicht hast du die Namen schon gehört: **Android**, **iOS** oder **Windows**.' },
        { type: 'sort', title: 'Hardware oder Software?', bucketA: '✋ Hardware (anfassbar)', bucketB: '💭 Software (Programm)',
          items: [
            { text: 'Der Bildschirm', bucket: 'A' },
            { text: 'Eine Spiele-App', bucket: 'B' },
            { text: 'Die Kopfhörer', bucket: 'A' },
            { text: 'Das Betriebssystem', bucket: 'B', explain: 'Das Betriebssystem ist das Chef-Programm – Software!' },
            { text: 'Das Ladekabel', bucket: 'A' },
            { text: 'Ein Mal-Programm', bucket: 'B' }
          ] },
        { type: 'quiz', question: 'Was ist ein Betriebssystem?',
          options: [
            { text: 'Das Chef-Programm, das das ganze Gerät steuert', correct: true },
            { text: 'Ein Knopf am Handy' },
            { text: 'Ein Spiel' },
            { text: 'Das Ladegerät' }
          ],
          explain: 'Das Betriebssystem (zum Beispiel Android oder iOS) ist das Chef-Programm. Alle Apps fragen erst den Chef, bevor sie etwas tun dürfen.' },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Geräte-Safari 🔍', text:
          'Geht zusammen durch eure Wohnung und zählt alle Geräte, in denen ein Computer steckt!\n\nDenkt auch an die versteckten: Steckt in der Waschmaschine einer? Im Fernseher? Im Auto?\n\nWer findet mehr?' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 2
    // ---------------------------------------------------------
    {
      id: 'internet',
      title: 'Das Internet & WLAN',
      icon: '🌐',
      goal: 'Verstehen, was das Internet ist und wie Daten reisen',
      badge: { name: 'Netz-Entdecker', emoji: '🌐' },
      parentInfo: 'Kernbotschaft dieser Etappe: Alles, was gesendet wird, verlässt das Zuhause und reist durch ein weltweites Netz. Dieses Bild ist die Grundlage für alle späteren Datenschutz-Etappen. Die Router-Suche macht das abstrakte Netz zu Hause sichtbar.',
      steps: [
        { type: 'info', title: 'Was ist das Internet?', text:
          'Das **Internet** ist wie ein riesiges Straßennetz – aber statt Autos fahren dort **Nachrichten, Bilder und Videos**.\n\nMillionen Computer auf der ganzen Welt sind miteinander verbunden: durch Kabel unter der Erde, durch Funk – und sogar durch **dicke Kabel am Meeresboden**! 🌊\n\nWenn du ein Video schaust, reisen die Daten oft um die halbe Welt zu dir – schneller als ein Wimpernschlag.' },
        { type: 'info', title: 'WLAN und der Router', text:
          'Wie kommt das Internet zu euch nach Hause?\n\nBei euch steht ein Kästchen, das heißt **Router**. Er ist wie eure Haustür zum Internet: Alles, was rein oder raus geht, geht durch ihn.\n\n**WLAN** ist Funk – damit schickt der Router die Daten durch die Luft zu deinem Tablet, ganz ohne Kabel. Deshalb funktioniert das Tablet auch auf dem Sofa oder im Kinderzimmer.',
          tip: 'Falls Sie mögen: Am Router lässt sich später auch eine Kindersicherung und feste Internetzeiten einstellen – ein guter Anknüpfungspunkt für Etappe 11.' },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Das Internet gehört einer einzigen Firma.', answer: false, explain: 'Nein! Das Internet gehört niemandem allein – es besteht aus Millionen verbundenen Computern auf der ganzen Welt.' },
            { text: 'Unter dem Meer liegen echte Internet-Kabel.', answer: true, explain: 'Ja, wirklich! Riesige Kabel am Meeresboden verbinden die Länder miteinander.' },
            { text: 'WLAN schickt Daten durch die Luft.', answer: true, explain: 'Genau, WLAN ist Funk – wie ein unsichtbares Kabel durch die Luft.' },
            { text: 'Wenn ich ein Video schaue, reisen die Daten oft um die halbe Welt.', answer: true, explain: 'Stimmt! Und trotzdem dauert es nur einen Augenblick.' }
          ] },
        { type: 'quiz', question: 'Was macht der Router bei euch zu Hause?',
          options: [
            { text: 'Er ist eure Tür zum Internet – alles geht durch ihn', correct: true },
            { text: 'Er lädt das Handy auf' },
            { text: 'Er macht das Zimmer warm' },
            { text: 'Er speichert alle deine Spielsachen' }
          ],
          explain: 'Der Router verbindet euer Zuhause mit dem Internet – per Kabel nach draußen und per WLAN-Funk zu euren Geräten.' },
        { type: 'info', title: 'Das Wichtigste zum Merken', text:
          'Merk dir dieses Bild gut, wir brauchen es noch oft:\n\n**Alles, was du ins Internet schickst, verlässt euer Zuhause.** Ein Foto, eine Nachricht, ein Video – es reist durch den Router hinaus in das riesige Netz.\n\nUnd draußen im Netz kannst du es **nicht mehr zurückholen**. Deshalb lernst du in den nächsten Etappen, was man besser nicht losschickt!' },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Router-Suche 📡', text:
          'Sucht zusammen euren Router!\n\nWo steht er? Was blinkt an ihm? Folgt mal dem Kabel: Wo führt es hin?\n\nExtra-Frage zum Überlegen: Was passiert wohl, wenn man den Router ausschaltet?' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 3
    // ---------------------------------------------------------
    {
      id: 'apps',
      title: 'Apps, Downloads & Käufe',
      icon: '📲',
      goal: 'Sichere App-Quellen und Kostenfallen kennen',
      badge: { name: 'App-Profi', emoji: '📲' },
      parentInfo: 'Hier geht es um In-App-Kauf-Fallen und App-Berechtigungen. Prüfen Sie bei der Gemeinsam-Aufgabe ruhig echte Berechtigungen auf Ihrem Handy – und erwägen Sie, Käufe im Store mit einem Passwort/Fingerabdruck zu schützen (Einstellungen im App Store / Play Store).',
      steps: [
        { type: 'info', title: 'Woher kommen Apps?', text:
          'Eine **App** ist ein kleines Programm für dein Gerät: Spiele, Mal-Apps, Lern-Apps.\n\nApps holt man aus einem **App-Store** – das ist wie ein großer Laden für Programme. Das Herunterladen nennt man **Download**.\n\nWichtig: Apps nur aus dem echten Store laden – und **immer zusammen mit deinen Eltern**. Denn nicht jede App ist gut für Kinder.' },
        { type: 'quiz', question: 'Wo lädt man Apps am sichersten herunter?',
          options: [
            { text: 'Im offiziellen App-Store, zusammen mit den Eltern', correct: true },
            { text: 'Auf irgendeiner Internetseite, die "GRATIS!!!" schreit' },
            { text: 'Von einem USB-Stick, den man gefunden hat' },
            { text: 'Egal woher, Hauptsache das Spiel ist cool' }
          ],
          explain: 'Der offizielle Store prüft Apps, bevor sie hineindürfen. Auf fremden Seiten verstecken sich manchmal Schadprogramme.' },
        { type: 'info', title: 'Die Kostenlos-Falle 💎', text:
          'Viele Spiele kosten nichts – aber die Macher wollen trotzdem etwas verdienen. Wie?\n\n1. Sie zeigen dir **Werbung**.\n2. Sie verkaufen dir im Spiel Extra-Sachen: Diamanten, Münzen, Kostüme. Das heißt **In-App-Kauf** – und kostet **echtes Geld** von Mamas oder Papas Konto!\n\nSolche Angebote blinken oft und sagen "Nur heute!". Das ist ein Trick, damit du schnell klickst.' },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: '🎮 NUR HEUTE! 100 Diamanten für 4,99 € – JETZT KAUFEN!' }
          ],
          question: 'Mitten im Spiel blinkt dieses Angebot auf. Was machst du?',
          options: [
            { text: 'Schnell kaufen, bevor es weg ist!', verdict: 'bad', feedback: 'Lieber nicht! "Nur heute" ist fast immer ein Trick – das Angebot kommt wieder. Und es kostet echtes Geld deiner Eltern.' },
            { text: 'Meine Eltern fragen, bevor ich irgendetwas kaufe', verdict: 'good', feedback: 'Perfekt! Käufe sind immer Eltern-Sache. Gute Nachricht: Echte Angebote kommen fast immer wieder.' },
            { text: 'Wegklicken und einfach weiterspielen', verdict: 'ok', feedback: 'Auch gut! Wegklicken ist völlig okay. Wenn du unsicher bist, frag zusätzlich deine Eltern.' }
          ] },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Kinder dürfen ohne Eltern Apps kaufen.', answer: false, explain: 'Nein – Käufe sind immer Eltern-Sache. Auch In-App-Käufe!' },
            { text: 'Manche kostenlosen Spiele wollen später Geld haben.', answer: true, explain: 'Genau das ist die Kostenlos-Falle: Das Spiel ist gratis, die Diamanten nicht.' },
            { text: 'Eine App muss fragen, bevor sie deine Kamera benutzen darf.', answer: true, explain: 'Richtig! Das nennt man Berechtigung. Ob eine App Kamera, Mikrofon oder deinen Standort benutzen darf, entscheidet ihr – nicht die App.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: App-Detektive 🕵️', text:
          'Schaut euch zusammen ein Handy oder Tablet an:\n\n1. Sucht euch eine App aus und schaut in den Einstellungen nach: Welche **Berechtigungen** hat sie? Darf sie die Kamera benutzen? Das Mikrofon?\n2. Überlegt gemeinsam: Braucht die App das wirklich? Ein Mal-Spiel braucht kein Mikrofon!' },
        { type: 'rule', rule: 'Neue Apps und alle Käufe: Ich frage immer erst meine Eltern.', text:
          'Deine erste Goldene Regel! 📜\n\nAlle Goldenen Regeln kommen in deine Schatzkiste. Du findest sie jederzeit auf deiner Lernstraße – und in der großen Prüfung kommen sie wieder vor!' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 4
    // ---------------------------------------------------------
    {
      id: 'passwoerter',
      title: 'Accounts & Passwörter',
      icon: '🔑',
      goal: 'Starke Passwörter bauen und geheim halten',
      badge: { name: 'Passwort-Wächter', emoji: '🔑' },
      parentInfo: 'Der Merksatz-Trick (Satz → Anfangsbuchstaben) funktioniert auch für Erwachsene. Wichtig für Kinder dieser Altersstufe: Eltern dürfen (und sollten) die Passwörter kennen – Geheimhaltung gilt gegenüber allen anderen, auch besten Freunden. Für die Familie lohnt langfristig ein Passwort-Manager.',
      steps: [
        { type: 'info', title: 'Was ist ein Account?', text:
          'Ein **Account** (sprich: Ak-kaunt) ist wie dein **eigenes Zimmer im Internet**: bei einem Spiel, einer Lern-App oder später mal bei einer Nachrichten-App.\n\nIn deinem Zimmer sind deine Sachen: dein Spielstand, deine Bilder, dein Name.\n\nUnd wie ein echtes Zimmer hat der Account einen Schlüssel: das **Passwort**. Wer dein Passwort kennt, kommt in dein Zimmer!' },
        { type: 'info', title: 'Der Merksatz-Trick 🪄', text:
          'Ein gutes Passwort ist **lang** und **schwer zu erraten**. Dein Name oder "1234" sind schlechte Passwörter – die errät jeder!\n\nFino zeigt dir den Merksatz-Trick:\n\nDenk dir einen lustigen Satz aus: **"Mein Hund Bello frisst 2 Würstchen!"**\n\nNimm von jedem Wort den ersten Buchstaben: **MHBf2W!**\n\nFertig ist ein super Passwort, das du dir merken kannst – und sonst niemand errät!' },
        { type: 'quiz', question: 'Welches Passwort ist am stärksten?',
          options: [
            { text: 'anna' },
            { text: '1234' },
            { text: 'MHBf2W!', correct: true },
            { text: 'passwort' }
          ],
          explain: '"MHBf2W!" kommt vom Merksatz "Mein Hund Bello frisst 2 Würstchen!" – lang, mit Zahlen und Zeichen, und nur du kennst den Satz. Die anderen drei errät ein Computer in weniger als einer Sekunde!' },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Meiner besten Freundin darf ich mein Passwort verraten.', answer: false, explain: 'Nein – auch besten Freunden nicht! Nicht weil sie böse sind, sondern weil Geheimnisse schnell weiterrutschen. Passwort = geheim.' },
            { text: 'Mama und Papa dürfen meine Passwörter kennen.', answer: true, explain: 'Ja! Deine Eltern sind die einzige Ausnahme. Sie helfen dir, wenn etwas schiefgeht.' },
            { text: 'Überall das gleiche Passwort zu benutzen ist schlau.', answer: false, explain: 'Lieber nicht: Wenn jemand das eine Passwort herausfindet, kommt er sonst in ALLE deine Zimmer.' }
          ] },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: 'Ey, sag mir dein Tablet-Passwort! Sonst bin ich nicht mehr dein Freund! 😠' }
          ],
          question: 'Ein Kind aus deiner Klasse will dein Passwort. Was machst du?',
          options: [
            { text: 'Ich verrate es – ich will den Streit nicht', verdict: 'bad', feedback: 'Verstehbar, aber: Ein echter Freund erpresst dich nicht. Dein Passwort bleibt geheim – das ist keine Gemeinheit, das ist die Regel.' },
            { text: '"Nein, Passwörter sind geheim." – Und ich erzähle es zu Hause', verdict: 'good', feedback: 'Stark! Nein sagen ist hier genau richtig. Und den Erwachsenen davon zu erzählen auch.' },
            { text: 'Ich sage ein falsches Passwort', verdict: 'ok', feedback: 'Immerhin bleibt dein Passwort geheim! Noch besser: klar Nein sagen und zu Hause davon erzählen.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Passwort-Werkstatt 🔧', text:
          'Baut zusammen ein Super-Passwort mit dem Merksatz-Trick!\n\n1. Denkt euch einen lustigen Satz aus (je verrückter, desto besser).\n2. Nehmt die Anfangsbuchstaben, Zahlen bleiben Zahlen.\n3. Übt, ob ihr es euch beide merken könnt – nur im Kopf, nicht auf einen Zettel am Bildschirm!' },
        { type: 'rule', rule: 'Mein Passwort ist geheim. Nur Mama oder Papa dürfen es kennen.', text:
          'Die zweite Goldene Regel für deine Schatzkiste! 📜\n\nMerke: Nicht mal die beste Freundin oder der beste Freund – aber deine Eltern immer.' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 5
    // ---------------------------------------------------------
    {
      id: 'daten',
      title: 'Meine Daten gehören mir',
      icon: '🛡️',
      goal: 'Persönliche Daten erkennen und schützen',
      badge: { name: 'Daten-Beschützer', emoji: '🛡️' },
      parentInfo: 'Kernregel: Klarname, Adresse, Schule, Telefonnummer und Alter bleiben offline. Der gemeinsam gewählte Spitzname (Nickname) ist das wichtigste Werkzeug – er sollte nichts über Identität, Alter oder Wohnort verraten (also nicht "Lena2019Berlin").',
      steps: [
        { type: 'info', title: 'Was sind persönliche Daten?', text:
          '**Persönliche Daten** sind alle Sachen, die verraten, **wer du bist** und **wo man dich findet**:\n\n• dein echter Name\n• deine Adresse\n• deine Schule\n• deine Telefonnummer\n• dein Geburtstag\n• Fotos von dir\n\nDiese Daten sind wie dein **Hausschlüssel**: Du gibst ihn ja auch nicht Fremden auf der Straße!' },
        { type: 'info', title: 'Warum ist das wichtig?', text:
          'Erinnerst du dich an Etappe 2? **Alles, was du ins Internet schickst, verlässt euer Zuhause** – und du kannst es nicht zurückholen.\n\nWenn Fremde deinen Namen, deine Schule oder deine Adresse kennen, können sie so tun, als würden sie dich kennen. Das kann gefährlich werden.\n\nDeshalb gilt: Im Internet bist du nicht Lena Müller aus der Waldschule – im Internet bist du **BlitzEinhorn7**! 🦄⚡' },
        { type: 'sort', title: 'Darf ins Internet – oder bleibt geheim?', bucketA: '✅ Darf ins Internet', bucketB: '🔒 Bleibt geheim',
          items: [
            { text: 'Deine Lieblingsfarbe', bucket: 'A' },
            { text: 'Deine echte Adresse', bucket: 'B' },
            { text: 'Dein erfundener Spitzname', bucket: 'A' },
            { text: 'Der Name deiner Schule', bucket: 'B', explain: 'Wer deine Schule kennt, weiß, wo er dich jeden Tag finden kann!' },
            { text: 'Dein Lieblingstier', bucket: 'A' },
            { text: 'Deine Telefonnummer', bucket: 'B' },
            { text: 'Dein voller echter Name', bucket: 'B' },
            { text: 'Dein Alter und Geburtstag', bucket: 'B', explain: 'Auch dein Alter geht Fremde nichts an – zusammen mit anderen Daten verrät es zu viel über dich.' }
          ] },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: 'Hey! Coole Spielfigur! 😄' },
            { from: 'them', text: 'Auf welche Schule gehst du eigentlich?' }
          ],
          question: 'Jemand im Spiele-Chat fragt nach deiner Schule. Was machst du?',
          options: [
            { text: 'Ich sage den Namen meiner Schule – ist doch nur eine Schule', verdict: 'bad', feedback: 'Vorsicht! Wer deine Schule kennt, weiß, wo er dich jeden Tag finden kann. Das geht niemanden im Internet etwas an.' },
            { text: 'Ich antworte nicht darauf und erzähle es meinen Eltern', verdict: 'good', feedback: 'Genau richtig! Solche Fragen sind ein Warnzeichen. Du musst im Internet niemandem antworten.' },
            { text: 'Ich frage zurück: "Warum willst du das wissen?"', verdict: 'ok', feedback: 'Besser als antworten! Aber am sichersten ist: gar nicht darauf eingehen und es deinen Eltern zeigen.' }
          ] },
        { type: 'quiz', question: 'Ein neues Spiel fragt bei der Anmeldung nach deinem Namen. Was trägst du ein?',
          options: [
            { text: 'Meinen vollen echten Namen' },
            { text: 'Meinen Spitznamen – den ich mit meinen Eltern ausgesucht habe', correct: true },
            { text: 'Den Namen meiner Schwester' },
            { text: 'Namen, Adresse und Telefonnummer, damit alles stimmt' }
          ],
          explain: 'Im Internet benutzt du einen Spitznamen (Nickname), der nichts über dich verrät. Und anmelden tust du dich sowieso nur zusammen mit deinen Eltern – Goldene Regel aus Etappe 3!' },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Spitznamen-Werkstatt 🦄', text:
          'Denkt euch zusammen einen richtig coolen Spitznamen aus!\n\nRegeln: Er darf nichts verraten – keinen echten Namen, kein Alter, keinen Wohnort. Also nicht "Lena2019", sondern lieber "BlitzEinhorn" oder "RaketenPanda".\n\nDen benutzt ihr ab jetzt, wenn irgendwo ein Name gebraucht wird.' },
        { type: 'rule', rule: 'Ich verrate im Internet nicht meinen echten Namen, meine Adresse, meine Schule oder meine Telefonnummer.', text:
          'Eine der wichtigsten Goldenen Regeln überhaupt! 📜\n\nDeine Daten sind wie dein Hausschlüssel – die bekommt kein Fremder.' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 6
    // ---------------------------------------------------------
    {
      id: 'fotos',
      title: 'Fotos & Kamera',
      icon: '📷',
      goal: 'Fotos schützen, Kamera im Griff haben',
      badge: { name: 'Foto-Fuchs', emoji: '📷' },
      parentInfo: 'Zwei Richtungen: eigene Fotos schützen UND die Rechte anderer achten (Recht am eigenen Bild, auch im Familien- und Klassenkontext). Das Kamera-Abkleben ist bewusst als "Profi-Trick" positiv besetzt. Reflektieren Sie gern auch das eigene Teilen von Kinderfotos ("Sharenting").',
      steps: [
        { type: 'info', title: 'Die Zahnpasta-Regel 🪥', text:
          'Fino zeigt dir ein Experiment (nur im Kopf!): Drück Zahnpasta aus der Tube. Und jetzt… steck sie wieder rein. Klappt nicht, oder?\n\n**Genauso ist es mit Fotos im Internet.** Einmal losgeschickt, kannst du sie nicht mehr zurückholen. Jeder kann sie kopieren und weiterschicken – und selbst wenn du löschst, hat vielleicht schon jemand eine Kopie.\n\nEin Foto von dir verrät viel: dein Gesicht, deine Wohnung, deinen Schulweg.' },
        { type: 'quiz', question: 'Du brauchst ein Profilbild für ein Spiel. Was nimmst du?',
          options: [
            { text: 'Ein Foto von mir' },
            { text: 'Ein selbstgemaltes Bild oder einen Avatar', correct: true },
            { text: 'Ein Foto von meiner Freundin' },
            { text: 'Ein Foto von unserem Haus' }
          ],
          explain: 'Ein gemaltes Bild oder ein Avatar (wie dein Tier-Bild hier in der App!) ist perfekt. Fotos von dir, deinen Freunden oder eurem Zuhause bleiben privat.' },
        { type: 'info', title: 'Der Kamera-Trick der Profis 🕶️', text:
          'Fast jedes Gerät hat eine Kamera und ein Mikrofon. Apps müssen **fragen**, bevor sie sie benutzen dürfen (das kennst du schon: **Berechtigungen**).\n\nAber echte Computer-Profis machen noch etwas: Sie **kleben die Kamera ab**, wenn sie sie nicht brauchen! Ein kleiner Aufkleber reicht.\n\nWarum? Falls doch mal ein Schadprogramm die Kamera heimlich anschaltet, sieht es nur… Aufkleber! 😎' },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Ein Foto aus dem Internet kann jeder kopieren und weiterschicken.', answer: true, explain: 'Leider ja. Deshalb überlegt man VOR dem Hochladen – danach ist es zu spät.' },
            { text: 'Wenn ich ein Foto lösche, ist es überall weg.', answer: false, explain: 'Nein – die Zahnpasta-Regel! Kopien können längst woanders sein.' },
            { text: 'Ich muss andere fragen, bevor ich Fotos von ihnen mache oder verschicke.', answer: true, explain: 'Ja! Jeder Mensch darf selbst bestimmen, was mit Bildern von ihm passiert. Das gilt auch für dich: Du darfst Nein sagen!' }
          ] },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: '😂 Haha, guck mal, das Foto von dir beim Stolpern! Das schick ich in den Klassenchat!' }
          ],
          question: 'Dein Freund will ein peinliches Foto von dir verschicken. Du findest das doof. Was machst du?',
          options: [
            { text: 'Nichts sagen – ich will nicht als Spielverderber gelten', verdict: 'bad', feedback: 'Dein Bild gehört dir! Du darfst immer Nein sagen, wenn jemand Fotos von dir verschicken will. Das ist kein Spielverderben, das ist dein Recht.' },
            { text: '"Nein, das möchte ich nicht. Lösch es bitte."', verdict: 'good', feedback: 'Stark! Genau so. Dein Bild gehört dir. Und wenn er es trotzdem verschickt: Erzähl es einem Erwachsenen.' },
            { text: 'Ich mache zur Rache ein peinliches Foto von ihm', verdict: 'bad', feedback: 'Verständlich, aber dann machst du genau das Gleiche falsch. Besser: klar Nein sagen und notfalls Hilfe holen.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Kamera-Check 📷', text:
          '1. Klebt zusammen die Kameras ab, die ihr selten braucht (Laptop, Tablet) – ein Sticker oder Klebeband reicht. Für Videoanrufe mit Oma nehmt ihr ihn einfach kurz ab!\n2. Schaut in den Einstellungen: Welche Apps dürfen die Kamera benutzen? Braucht jede das wirklich?' },
        { type: 'rule', rule: 'Ich lade keine Fotos von mir hoch – und frage andere, bevor ich Fotos von ihnen mache oder teile.', text:
          'Die Zahnpasta-Regel kommt in deine Schatzkiste! 📜\n\nEinmal im Netz, immer im Netz – deshalb: erst denken, dann knipsen, im Zweifel gar nicht hochladen.' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 7
    // ---------------------------------------------------------
    {
      id: 'fremde',
      title: 'Fremde im Netz',
      icon: '🎭',
      goal: 'Wissen: Man sieht nie, wer wirklich schreibt',
      badge: { name: 'Durchblicker', emoji: '🎭' },
      parentInfo: 'Die sensibelste Etappe (Cybergrooming-Prävention, kindgerecht). Kernbotschaften: (1) Identitäten im Netz sind nicht prüfbar, (2) Warnzeichen: Geheimhaltungswünsche, Geschenke, übermäßige Komplimente, Treffen-Vorschläge, (3) Erzählen ist immer richtig und folgenlos. Das Rollenspiel in der Gemeinsam-Aufgabe ist wichtig – bitte wirklich durchspielen und dabei auch das "gute Gefühl danach" besprechen.',
      steps: [
        { type: 'info', title: 'Die unsichtbare Maske 🎭', text:
          'Im Internet trägt jeder eine **unsichtbare Maske**: Man sieht nur, was jemand **schreibt** – nicht, wer wirklich dahintersteckt.\n\n"Lisa, 8 Jahre, mag Pferde" kann in echt ein erwachsener Mann sein. Das Profilbild? Kann aus dem Internet kopiert sein. Der Name? Ausgedacht.\n\nNicht alle Menschen im Netz lügen! Aber – und das ist der Punkt – **du kannst es nicht erkennen**. Niemand kann das.' },
        { type: 'quiz', question: 'Woran erkennst du SICHER, wer im Chat wirklich schreibt?',
          options: [
            { text: 'Am Profilbild' },
            { text: 'Am Namen' },
            { text: 'Daran, dass die Person nett schreibt' },
            { text: 'Gar nicht – genau das ist das Problem', correct: true }
          ],
          explain: 'Bilder, Namen und nette Worte kann jeder faken. Es gibt KEINEN sicheren Weg zu erkennen, wer wirklich am anderen Ende sitzt. Deshalb gelten im Internet besondere Regeln.' },
        { type: 'info', title: 'Fino zeigt dir die Warnzeichen 🚩', text:
          'Wenn jemand im Internet das hier macht, gehen bei dir die Alarmglocken an:\n\n🚩 Er sagt: **"Das bleibt unser Geheimnis!"**\n🚩 Er macht dir **Geschenke** oder ganz viele Komplimente\n🚩 Er will **Fotos** von dir haben\n🚩 Er will sich mit dir **treffen**\n🚩 Er sagt: "Erzähl deinen Eltern nichts!"\n\nMerke: **Erwachsene, die es gut meinen, bitten Kinder NIE um Geheimnisse vor ihren Eltern.**',
          tip: 'Diese Warnzeichen-Liste ist der Kern der Cybergrooming-Prävention. Es hilft, sie gelegentlich beiläufig zu wiederholen ("Weißt du noch, die Alarmglocken?").' },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: 'Du spielst echt mega gut! 🏆' },
            { from: 'them', text: 'Ich hab ein Geschenk für dich – 500 Münzen! Wollen wir uns im Park treffen? Aber psst, sag deinen Eltern nichts, die verstehen das nicht 😉' }
          ],
          question: '"SuperGamer99" aus dem Spiel schreibt dir das. Was machst du?',
          options: [
            { text: 'Hingehen – 500 Münzen sind mega!', verdict: 'bad', feedback: 'Stopp! Zähl mal die Warnzeichen: Geschenk 🚩, Treffen 🚩, "sag deinen Eltern nichts" 🚩. Das sind DREI Alarmglocken. So schreibt niemand, der es gut meint.' },
            { text: 'Nicht antworten und es sofort meinen Eltern zeigen', verdict: 'good', feedback: 'Perfekt! Drei Warnzeichen auf einmal: Geschenk, Treffen, Geheimhaltung. Genau solche Nachrichten zeigst du immer einem Erwachsenen – und du bekommst dafür niemals Ärger.' },
            { text: 'Absagen, aber weiter mit ihm chatten – er ist ja sonst nett', verdict: 'bad', feedback: 'Das Absagen ist gut! Aber jemand, der dich heimlich treffen will, ist kein Chat-Freund. Zeig die Nachricht deinen Eltern.' }
          ] },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Wer im Chat nett ist, ist bestimmt auch in echt nett.', answer: false, explain: 'Das kann man nicht wissen! Nett schreiben kann jeder – auch jemand mit schlechten Absichten. Gerade die fangen oft besonders nett an.' },
            { text: '"Das bleibt unser Geheimnis" ist ein Warnzeichen.', answer: true, explain: 'Ein ganz großes! Gute Menschen verlangen keine Geheimnisse vor deinen Eltern.' },
            { text: 'Wenn ich meinen Eltern von so einer Nachricht erzähle, bekomme ich Ärger.', answer: false, explain: 'Niemals! Erzählen ist immer richtig und mutig. Deine Eltern sind stolz auf dich, wenn du kommst.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Rollenspiel 🎭', text:
          'Spielt die Situation einmal durch – das macht stark für den Ernstfall!\n\nDie erwachsene Person spielt "SuperGamer99" und schreibt auf einen Zettel nette Chat-Nachrichten mit Warnzeichen (Geschenk, Geheimnis, Treffen).\n\nDas Kind übt laut: **"Nein. Ich zeige das meinen Eltern."**\n\nUnd dann besprecht: Wie hat sich das angefühlt? (Tipp an die Eltern: Jetzt feierlich versprechen, dass Erzählen NIE Ärger gibt!)' },
        { type: 'rule', rule: 'Ich weiß nie sicher, wer im Internet wirklich schreibt. Treffen mit Internet-Bekannten? Nur wenn meine Eltern es wissen und dabei sind.', text:
          'Vielleicht die wichtigste Goldene Regel von allen. 📜\n\nUnd denk an die Alarmglocken: Geheimnisse 🚩 Geschenke 🚩 Treffen 🚩' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 8
    // ---------------------------------------------------------
    {
      id: 'stopp',
      title: 'Stopp! Komische Nachrichten',
      icon: '🚨',
      goal: 'Den Stopp-Plan kennen: nicht antworten, zeigen, blockieren',
      badge: { name: 'Mut-Held', emoji: '🚨' },
      parentInfo: 'Diese Etappe gibt dem Kind einen konkreten Notfallplan. Das Wichtigste steuern Sie bei: das glaubwürdige, wiederholte Versprechen, dass Zeigen NIE zu Ärger oder Gerätewegnahme führt (sonst schweigen Kinder aus Angst). Beweise nicht löschen lassen. Externe Hilfe: Nummer gegen Kummer 116 111 (kostenlos, anonym), klicksafe.de für Meldewege.',
      steps: [
        { type: 'info', title: 'Das Wichtigste zuerst ❤️', text:
          'Manchmal passiert im Internet etwas Doofes: eine **gemeine Nachricht**, ein **gruseliges Bild** oder eine **komische Frage** von jemandem.\n\nBevor Fino dir zeigt, was du dann tust, musst du eins wissen:\n\n**Du bist daran NIEMALS schuld.** Auch nicht, wenn du irgendwo draufgeklickt hast. Die Schuld hat immer der, der so etwas schickt – nie du.\n\nUnd: Wenn du es einem Erwachsenen erzählst, bekommst du **keinen Ärger**. Versprochen.' },
        { type: 'info', title: 'Der Stopp-Plan 🛑', text:
          'Wenn dir etwas im Internet ein **mulmiges Gefühl** macht, mach diese 3 Schritte:\n\n**1. STOPP** ✋ – Nicht antworten. Nicht zurückschimpfen. Nichts anklicken.\n\n**2. ZEIGEN** 👀 – Hol einen Erwachsenen und zeig ihm den Bildschirm. Wichtig: **Nicht löschen!** Die Nachricht ist ein Beweis.\n\n**3. BLOCKIEREN & MELDEN** 🚫 – Zusammen mit dem Erwachsenen blockiert ihr den Absender und meldet ihn.\n\nDein Bauchgefühl ist dein bester Helfer: Wenn es sich komisch anfühlt, IST es komisch.' },
        { type: 'quiz', question: 'Eine Nachricht macht dir ein mulmiges Gefühl. Was machst du ZUERST?',
          options: [
            { text: 'Zurückschimpfen – der soll das lassen!' },
            { text: 'Schnell löschen und niemandem erzählen' },
            { text: 'Nicht antworten und es einem Erwachsenen zeigen', correct: true },
            { text: 'An alle Freunde weiterleiten und fragen, was das soll' }
          ],
          explain: 'Der Stopp-Plan hilft dir: nicht antworten, nicht löschen, einem Erwachsenen zeigen. Löschen wäre schlecht – die Nachricht ist ein Beweis. Und Weiterleiten verbreitet das Doofe nur noch mehr.' },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: '⚠️ Schick dieses Video an 10 Freunde weiter, SONST passiert deiner Familie etwas Schlimmes!!! ⚠️' }
          ],
          question: 'So eine Kettennachricht landet bei dir. Dein Herz klopft. Was machst du?',
          options: [
            { text: 'Schnell an 10 Freunde weiterschicken – sicher ist sicher', verdict: 'bad', feedback: 'Verständlich, dass du Angst hast! Aber Kettenbriefe LÜGEN immer. Es passiert nichts – außer dass jetzt 10 Freunde auch Angst haben. Nicht weiterschicken!' },
            { text: 'Nicht weiterschicken und es einem Erwachsenen zeigen', verdict: 'good', feedback: 'Super mutig! Kettenbriefe wollen dir Angst machen, aber sie lügen immer. Es passiert nichts. Und dass du es zeigst, ist genau richtig.' },
            { text: 'Löschen und versuchen, es zu vergessen', verdict: 'ok', feedback: 'Nicht weiterschicken ist schon mal gut! Aber behalt das mulmige Gefühl nicht für dich – erzähl es einem Erwachsenen. Dann ist es nur noch halb so gruselig.' }
          ] },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Wenn ich etwas Fieses zeige, bekomme ich Ärger oder mein Tablet wird weggenommen.', answer: false, explain: 'Nein, niemals! Das ist das große Versprechen deiner Eltern. Zeigen ist mutig und immer richtig.' },
            { text: 'Ein mulmiges Gefühl im Bauch ist ein gutes Warnsignal.', answer: true, explain: 'Ja! Dein Bauchgefühl ist wie eine eingebaute Alarmanlage. Hör auf sie.' },
            { text: 'Fiese Nachrichten lösche ich am besten sofort.', answer: false, explain: 'Nein – erst zeigen! Die Nachricht ist ein Beweis. Gelöscht kann niemand mehr helfen herauszufinden, wer das war.' },
            { text: 'Es gibt eine Telefonnummer, bei der Kinder immer anrufen können.', answer: true, explain: 'Ja! Die "Nummer gegen Kummer": 116 111. Kostenlos, und du musst nicht mal deinen Namen sagen.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Das große Versprechen 🤝', text:
          'Jetzt kommt der wichtigste Moment im ganzen Führerschein – und er ist für die Erwachsenen:\n\n**Die erwachsene Person verspricht feierlich** (mit Handschlag!):\n"Du kannst mir IMMER alles zeigen, was dir im Internet begegnet. Du bekommst dafür niemals Ärger, und ich nehme dir auch nicht dein Gerät weg."\n\nUnd zusammen merkt ihr euch: **Nummer gegen Kummer: 116 111** – da können Kinder immer anrufen, kostenlos und ohne Namen.' },
        { type: 'rule', rule: 'Bei komischen Nachrichten: Stopp – nicht antworten – einem Erwachsenen zeigen. Ich bin nie schuld und bekomme nie Ärger.', text:
          'Deine Mut-Regel für die Schatzkiste! 📜\n\nStopp ✋ → Zeigen 👀 → Blockieren 🚫' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 9
    // ---------------------------------------------------------
    {
      id: 'wahrheit',
      title: 'Wahr oder ausgedacht?',
      icon: '🔍',
      goal: 'Nicht alles glauben, Werbung erkennen',
      badge: { name: 'Fakten-Fuchs', emoji: '🔍' },
      parentInfo: 'Früh geübtes gesundes Misstrauen ist die beste Impfung gegen Falschinformation. Neu und wichtig: Auch Fotos und Videos können komplett KI-generiert sein. Beim gemeinsamen Werbe-Detektiv-Spiel gern auch YouTube-Kanäle anschauen: Wo ist da Werbung versteckt ("Produktplatzierung")?',
      steps: [
        { type: 'info', title: 'Jeder kann alles behaupten', text:
          'Im Internet kann **jeder** etwas schreiben und hochladen. Niemand prüft vorher, ob es stimmt!\n\nManches ist **wahr**. Manches ist **Quatsch**. Manches ist **Werbung**, die etwas verkaufen will. Und manches ist **extra gelogen**, um Leute reinzulegen – das nennt man **Fake**.\n\nSogar Fotos und Videos können am Computer erfunden sein! Es gibt Programme (künstliche Intelligenz), die täuschend echte Bilder von Dingen machen, die nie passiert sind.' },
        { type: 'quiz', question: 'Ein Video sagt: "Schokolade macht schlau – Wissenschaftler haben es bewiesen!" Was denkst du?',
          options: [
            { text: 'Super, dann esse ich ab jetzt nur noch Schokolade!' },
            { text: 'Das KANN stimmen, muss aber nicht – ich frage einen Erwachsenen und wir prüfen es', correct: true },
            { text: 'Videos lügen nie, da sieht man ja alles' },
            { text: 'Ich schicke es sofort allen Freunden' }
          ],
          explain: '"Wissenschaftler sagen…" schreibt sich leicht – ob es stimmt, ist eine andere Frage. Erst prüfen (zum Beispiel in einem Kinderlexikon wie "frag-finn" oder mit den Eltern), dann glauben, dann vielleicht teilen.' },
        { type: 'sort', title: 'Eher vertrauen – oder erst prüfen?', bucketA: '👍 Eher vertrauenswürdig', bucketB: '🤔 Erst prüfen!',
          items: [
            { text: 'Ein Kinderlexikon', bucket: 'A' },
            { text: 'Ein Video von einem Unbekannten', bucket: 'B' },
            { text: 'Was deine Lehrerin erklärt', bucket: 'A' },
            { text: 'Werbung für ein Spielzeug', bucket: 'B', explain: 'Werbung will verkaufen – sie zeigt nur die schönste Seite!' },
            { text: 'Eine Kettennachricht', bucket: 'B', explain: 'Kettennachrichten sind fast immer erfunden – erinnerst du dich an Etappe 8?' }
          ] },
        { type: 'info', title: 'Werbung erkennen 📢', text:
          '**Werbung** will immer eins: dass ihr etwas **kauft**. Deshalb zeigt sie alles besonders toll – das Spielzeug fliegt fast von allein, der Joghurt macht Superkräfte…\n\nSo erkennst du Werbung:\n• Es steht **"Anzeige"**, **"Werbung"** oder **"Gesponsert"** dabei\n• Sie taucht plötzlich im Spiel oder Video auf\n• Auch YouTuber machen Werbung – wenn sie ein Produkt in die Kamera halten, bekommen sie oft Geld dafür!' },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Wenn ganz viele Leute etwas teilen, ist es bestimmt wahr.', answer: false, explain: 'Nein! Auch Quatsch wird millionenfach geteilt – gerade Quatsch, weil er oft spannender klingt als die Wahrheit.' },
            { text: 'Bilder können am Computer verändert oder komplett erfunden werden.', answer: true, explain: 'Ja, und zwar täuschend echt. "Ich hab\'s doch gesehen!" reicht heute nicht mehr als Beweis.' },
            { text: 'Werbung zeigt Sachen immer genau so, wie sie wirklich sind.', answer: false, explain: 'Werbung zeigt die Schokoladenseite – ihr Job ist verkaufen, nicht die volle Wahrheit sagen.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Werbe-Detektive 🕵️', text:
          'Werdet Werbe-Detektive! Sucht zusammen 3 Beispiele für Werbung – im Spiel, in einem Video, im Prospekt oder an der Bushaltestelle.\n\nFragt euch bei jedem: **Was will diese Werbung von uns? Und was verschweigt sie wohl?**' },
        { type: 'rule', rule: 'Nicht alles im Internet ist wahr. Wenn ich unsicher bin, frage ich einen Erwachsenen, bevor ich es glaube oder teile.', text:
          'Die Fakten-Fuchs-Regel für deine Schatzkiste! 📜\n\nErst prüfen – dann glauben – dann (vielleicht) teilen.' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 10
    // ---------------------------------------------------------
    {
      id: 'nett',
      title: 'Nett im Netz',
      icon: '💬',
      goal: 'Fair bleiben, Cybermobbing erkennen',
      badge: { name: 'Netz-Freund', emoji: '💬' },
      parentInfo: 'Perspektivwechsel-Etappe: Das Kind lernt beide Rollen kennen – nicht verletzen und sich nicht verletzen lassen. Der "Ins-Gesicht-sagen"-Test ist die praktischste Alltagsregel. Beim Thema Zuschauen bei Mobbing gilt: Hilfe holen ist kein Petzen – dieser Unterschied ist für Kinder wichtig und sollte besprochen werden.',
      steps: [
        { type: 'info', title: 'Echte Menschen, echte Gefühle', text:
          'Hinter jedem Bildschirm sitzt ein **echter Mensch mit echten Gefühlen**.\n\nDas Fiese: Beim Schreiben sieht man das Gesicht des anderen nicht. Man sieht nicht, ob er lacht oder weint. Und geschriebene Worte können **mehr wehtun** als gesprochene – man liest sie wieder und wieder.\n\nWas als Witz gemeint war, kann beim anderen als Gemeinheit ankommen. Ohne Lächeln, ohne "war nur Spaß"-Stimme.' },
        { type: 'quiz', question: 'Du willst etwas Freches in den Chat schreiben. Welcher Test hilft dir vorher?',
          options: [
            { text: '"Würde ich das der Person auch direkt ins Gesicht sagen?"', correct: true },
            { text: '"Finden das die anderen im Chat lustig?"' },
            { text: '"Kann mir jemand beweisen, dass ich das war?"' },
            { text: '"Schreiben andere sowas auch?"' }
          ],
          explain: 'Der Ins-Gesicht-sagen-Test: Wenn du es der Person nicht freundlich ins Gesicht sagen würdest, dann schreib es auch nicht. Erst denken, dann senden.' },
        { type: 'scenario', title: 'Was würdest du tun?',
          chat: [
            { from: 'them', text: '😂😂 Habt ihr das peinliche Bild von Mia gesehen?' },
            { from: 'them', text: 'Voll die Lachnummer, schreibt alle mal was drunter!' }
          ],
          question: 'Im Klassenchat machen sich alle über Mia lustig. Was machst du?',
          options: [
            { text: 'Mitlachen – die anderen machen es ja auch', verdict: 'bad', feedback: 'Wenn viele mitmachen, heißt das nicht, dass es okay ist. Für Mia fühlt sich das furchtbar an – das nennt man Cybermobbing.' },
            { text: 'Nicht mitmachen, Mia fragen wie es ihr geht, und einem Erwachsenen Bescheid sagen', verdict: 'good', feedback: 'Das ist richtig stark! Nicht mitmachen ist gut – Mia beistehen und Hilfe holen ist noch besser. Hilfe holen ist übrigens kein Petzen: Petzen will jemanden reinreiten, Hilfe holen will jemanden beschützen.' },
            { text: 'Nichts schreiben, aber auch nichts sagen', verdict: 'ok', feedback: 'Immerhin machst du nicht mit! Aber Mia geht es schlecht, und die anderen machen weiter. Mit einem Erwachsenen zu reden würde ihr wirklich helfen – das ist kein Petzen.' }
          ] },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Was ich im Chat schreibe, kann gespeichert und anderen gezeigt werden.', answer: true, explain: 'Ja – Screenshots! Auch "gelöschte" Nachrichten hat oft schon jemand fotografiert. Schreib nur, wozu du auch morgen noch stehst.' },
            { text: 'Beim Auslachen nur zugucken und nichts sagen ist völlig okay.', answer: false, explain: 'Zugucken hilft leider den Fiesen – die denken dann, alle finden es gut. Schon EIN Kind, das "Hört auf" schreibt oder Hilfe holt, kann alles ändern.' },
            { text: 'Ein netter Kommentar kann jemandem den ganzen Tag retten.', answer: true, explain: 'Ja! Das Netz wird durch dich netter oder fieser – du entscheidest mit.' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Die Nett-Nachricht 💌', text:
          'Dreht den Spieß um: Schreibt zusammen jemandem eine richtig **nette** Nachricht! Der Oma, einem Freund, der Tante.\n\nZum Beispiel: "Ich hab heute an dich gedacht und wollte dir sagen, dass du toll bist!"\n\nUnd dann beobachtet, was zurückkommt. 😊' },
        { type: 'rule', rule: 'Ich schreibe anderen nur, was ich ihnen auch freundlich ins Gesicht sagen würde.', text:
          'Die Netz-Freund-Regel für deine Schatzkiste! 📜\n\nUnd wenn andere gemein sind: nicht mitmachen, beistehen, Hilfe holen.' }
      ]
    },

    // ---------------------------------------------------------
    // Etappe 11
    // ---------------------------------------------------------
    {
      id: 'zeit',
      title: 'Bildschirmzeit & Familienregeln',
      icon: '⏰',
      goal: 'Pausen verstehen, gemeinsame Regeln vereinbaren',
      badge: { name: 'Zeit-Meister', emoji: '⏰' },
      parentInfo: 'Entlastende Botschaft: Dass Aufhören schwerfällt, ist kein Charakterfehler des Kindes, sondern Absicht der App-Designer (Autoplay, Streaks, Belohnungsschleifen). Die Familienregeln wirken am besten, wenn sie wirklich für ALLE gelten – auch für Sie. Vorlagen für einen "Mediennutzungsvertrag" gibt es z.B. bei mediennutzungsvertrag.de.',
      steps: [
        { type: 'info', title: 'Warum ist Aufhören so schwer?', text:
          'Kennst du das? "Nur noch ein Video!" – und plötzlich ist eine Stunde weg. ⏰\n\nFino verrät dir ein Geheimnis: **Das ist kein Zufall – und nicht deine Schuld!**\n\nApps und Videos sind **extra so gebaut**, dass man schwer aufhören kann: Das nächste Video startet von selbst. Das Spiel schenkt dir jeden Tag eine Belohnung, damit du ja wiederkommst. Schlaue Erwachsene haben sich das ausgedacht – so schlau musst du erstmal sein, um NICHT reinzufallen!' },
        { type: 'quiz', question: 'Warum startet das nächste Video von ganz allein?',
          options: [
            { text: 'Damit ich möglichst lange dranbleibe – das ist Absicht', correct: true },
            { text: 'Weil das Tablet kaputt ist' },
            { text: 'Aus Versehen' },
            { text: 'Damit ich Strom spare' }
          ],
          explain: 'Das nennt man Autoplay, und es ist volle Absicht: Je länger du schaust, desto mehr Werbung kann man dir zeigen. Wer das weiß, ist schon viel schwerer reinzulegen.' },
        { type: 'truefalse', title: 'Stimmt das?', statements: [
            { text: 'Direkt vor dem Schlafen ist Bildschirmzeit eine gute Idee.', answer: false, explain: 'Leider nein – das helle Licht und die spannenden Bilder halten dein Gehirn wach. Besser: mindestens eine Stunde vorher Schluss.' },
            { text: 'Draußen spielen und sogar Langeweile sind wichtig für dein Gehirn.', answer: true, explain: 'Ja! In Pausen und bei Langeweile sortiert dein Gehirn und hat die besten Ideen. Die besten Erfinder schwören auf Langeweile!' },
            { text: 'Medienregeln gelten nur für Kinder, nicht für Erwachsene.', answer: false, explain: 'Ha! Gute Frage für eure Familienregeln: Faire Regeln gelten für ALLE – auch für Mama und Papa am Esstisch. 😉' }
          ] },
        { type: 'together', title: 'Gemeinsam-Aufgabe: Eure Familienregeln 📝', text:
          'Jetzt seid ihr Gesetzgeber! Vereinbart zusammen **mindestens 3 Familien-Medienregeln** – und schreibt sie groß auf ein Blatt.\n\nIdeen:\n• Keine Geräte beim Essen (auch Eltern nicht!)\n• Eine Stunde vor dem Schlafen: Bildschirm aus\n• Erst Hausaufgaben/Draußen-Zeit, dann Bildschirm\n• Geräte schlafen nachts außerhalb des Kinderzimmers\n\nWichtig: Das Kind darf mitbestimmen – und die Regeln gelten für alle! Hängt das Blatt gut sichtbar auf.',
          tip: 'Ausführliche Vorlagen für einen echten Mediennutzungsvertrag: mediennutzungsvertrag.de (gemeinsames Projekt von Internet-ABC und klicksafe).' },
        { type: 'rule', rule: 'Bildschirm-Pausen gehören dazu. Unsere Familienregeln gelten für alle – auch für die Großen.', text:
          'Deine letzte Goldene Regel – die Schatzkiste ist voll! 📜\n\nDu hast jetzt alle 11 Etappen geschafft. Weißt du, was das bedeutet? **Die große Prüfung wartet auf dich!** 🏆' }
      ]
    }
  ],

  // -----------------------------------------------------------
  // Die große Prüfung (Etappe 12)
  // -----------------------------------------------------------
  exam: {
    title: 'Die große Führerschein-Prüfung',
    icon: '🏆',
    pass: 10, // bestanden ab 10 von 12 richtigen Antworten
    intro: 'Das ist sie: die große Prüfung! 🏆\n\n12 Fragen quer durch alle Etappen. Wenn du mindestens 10 richtig hast, bekommst du deinen Internet-Führerschein!\n\nKeine Sorge: Wenn es nicht klappt, kannst du es einfach nochmal versuchen. Tipp: Schau vorher in deine Schatzkiste mit den Goldenen Regeln!',
    questions: [
      { question: 'Was ist Software?',
        options: [
          { text: 'Programme, die man nicht anfassen kann – wie die Gedanken des Geräts', correct: true },
          { text: 'Ein besonders weiches Handy' },
          { text: 'Das Ladekabel' },
          { text: 'Der Bildschirm' }
        ],
        explain: 'Software sind die Programme – Hardware ist alles, was man anfassen kann.' },
      { question: 'Was ist das Internet?',
        options: [
          { text: 'Eine einzige riesige Firma' },
          { text: 'Millionen verbundene Computer auf der ganzen Welt', correct: true },
          { text: 'Ein Programm auf dem Tablet' },
          { text: 'Das WLAN-Kästchen im Flur' }
        ],
        explain: 'Das Internet ist ein weltweites Netz aus Millionen Computern – verbunden durch Kabel und Funk.' },
      { question: 'Im Spiel blinkt: "Nur heute! Diamanten für 4,99 €!" Was machst du?',
        options: [
          { text: 'Schnell kaufen, bevor es weg ist' },
          { text: 'Erst meine Eltern fragen – Käufe sind Eltern-Sache', correct: true },
          { text: 'Die Handynummer von Mama eingeben' },
          { text: 'Zehnmal draufklicken' }
        ],
        explain: 'Goldene Regel: Neue Apps und alle Käufe – immer erst die Eltern fragen!' },
      { question: 'Welches Passwort ist am stärksten?',
        options: [
          { text: 'Dein Vorname' },
          { text: '1234' },
          { text: 'passwort' },
          { text: 'Eins aus einem Merksatz, z.B. MHBf2W!', correct: true }
        ],
        explain: 'Der Merksatz-Trick: "Mein Hund Bello frisst 2 Würstchen!" wird zu MHBf2W! – lang und nicht zu erraten.' },
      { question: 'Wer darf dein Passwort kennen?',
        options: [
          { text: 'Meine beste Freundin / mein bester Freund' },
          { text: 'Alle aus meiner Klasse' },
          { text: 'Nur meine Eltern', correct: true },
          { text: 'Jeder, der nett fragt' }
        ],
        explain: 'Passwörter sind geheim – die einzige Ausnahme sind deine Eltern.' },
      { question: 'Jemand im Spiele-Chat fragt: "Wie heißt du richtig und wo wohnst du?" Was tust du?',
        options: [
          { text: 'Ich antworte ehrlich – lügen ist doch verboten' },
          { text: 'Ich sage nur die Straße, nicht die Hausnummer' },
          { text: 'Ich antworte nicht und zeige es meinen Eltern', correct: true },
          { text: 'Ich verrate es, wenn die Person nett ist' }
        ],
        explain: 'Name, Adresse, Schule, Telefonnummer: bleiben geheim. Solche Fragen sind ein Warnzeichen – zeig sie einem Erwachsenen.' },
      { question: 'Welches Profilbild ist am besten?',
        options: [
          { text: 'Ein Foto von mir' },
          { text: 'Ein Avatar oder selbstgemaltes Bild', correct: true },
          { text: 'Ein Foto von meiner Familie' },
          { text: 'Ein Foto von unserem Haus' }
        ],
        explain: 'Fotos von dir bleiben privat – die Zahnpasta-Regel! Ein Avatar verrät nichts über dich.' },
      { question: 'Warum kleben Profis die Kamera am Laptop ab?',
        options: [
          { text: 'Damit der Bildschirm nicht kaputt geht' },
          { text: 'Falls ein Schadprogramm die Kamera heimlich anschaltet, sieht es nichts', correct: true },
          { text: 'Weil Kameras hässlich sind' },
          { text: 'Damit das WLAN schneller wird' }
        ],
        explain: 'Ein kleiner Aufkleber, große Wirkung: Eine abgeklebte Kamera kann niemand heimlich benutzen.' },
      { question: '"SuperGamer99" schreibt: "Ich hab ein Geschenk für dich! Treffen wir uns? Sag deinen Eltern nichts!" Wie viele Warnzeichen sind das?',
        options: [
          { text: 'Keins – der ist doch nett' },
          { text: 'Eins' },
          { text: 'Drei: Geschenk, Treffen, Geheimhaltung', correct: true },
          { text: 'Warnzeichen gibt es nur im Straßenverkehr' }
        ],
        explain: 'Alle drei Alarmglocken auf einmal! 🚩🚩🚩 Nicht antworten, sofort den Eltern zeigen.' },
      { question: 'Eine Nachricht macht dir ein mulmiges Gefühl. Was ist der Stopp-Plan?',
        options: [
          { text: 'Zurückschimpfen, löschen, vergessen' },
          { text: 'Nicht antworten – einem Erwachsenen zeigen – blockieren', correct: true },
          { text: 'An alle Freunde weiterleiten' },
          { text: 'Das Tablet verstecken' }
        ],
        explain: 'Stopp ✋ → Zeigen 👀 → Blockieren 🚫. Und denk dran: Du bist nie schuld und bekommst nie Ärger fürs Zeigen.' },
      { question: 'Ein Video wurde millionenfach geteilt. Ist es deshalb wahr?',
        options: [
          { text: 'Ja, so viele Leute können sich nicht irren' },
          { text: 'Nein – auch Quatsch wird oft geteilt. Erst prüfen, dann glauben', correct: true },
          { text: 'Ja, Videos lügen nie' },
          { text: 'Nur wenn es lustig ist' }
        ],
        explain: 'Gerade erfundene Geschichten verbreiten sich schnell, weil sie spannend klingen. Erst prüfen – dann glauben – dann (vielleicht) teilen.' },
      { question: 'Im Klassenchat lachen alle über ein peinliches Bild von einem Kind. Was ist richtig?',
        options: [
          { text: 'Mitlachen, sonst bin ich der Langweiler' },
          { text: 'Nur zugucken und nichts machen' },
          { text: 'Nicht mitmachen, dem Kind beistehen und einem Erwachsenen Bescheid sagen', correct: true },
          { text: 'Ein noch lustigeres Bild suchen' }
        ],
        explain: 'Das ist Cybermobbing. Nicht mitmachen, beistehen, Hilfe holen – das ist kein Petzen, das ist beschützen.' }
    ]
  }
};
