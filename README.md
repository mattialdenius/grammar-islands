# Grammar Islands

Interaktive Web-App für Englischgrammatik an der Realschule (M-Niveau, Bildungsplan BW 2016 V2).
Aktueller Stand: Klasse 5, 17 Themen in 6 Units.

## Startbildschirm
Zuerst wählt man die Klasse, dann ein einzelnes Thema. Klassen ohne Inhalte sind als „kommt später“ markiert.

## Aufbau eines Themas
1. **Ansehen** – kurze Erklärung in Schritten, am Ende ein Merksatz fürs Heft
2. **Testen** – Wörter im Satz austauschen und sofort sehen, ob er passt
3. **Üben** – je zehn Aufgaben in den Stufen leicht, mittel und schwer, in gemischten Fünferrunden

Die Farbe des Himmels zeigt die Zeit: Türkis = Gegenwart, Rot = Vergangenheit. Grau heißt: passt nicht.
Im Zug ist jedes Satzglied ein Waggon. Gelb = Wer?, Rosa = Verb (alle Teile), Weiß = Was?, Blau = Wo?, Grün = Wann?, Orange = Endung oder Fragewort.

## Datenschutz
Die App speichert nichts (keine Cookies, kein Browser-Speicher) und lädt nichts von fremden Servern.
Die Content-Security-Policy in `index.html` verhindert, dass die App Daten versendet.
Der Hoster (GitHub Pages) sieht wie jeder Webserver die IP-Adressen der Besucher.

## Auf GitHub Pages veröffentlichen
Repository → Settings → Pages → „Deploy from a branch“ → `main` und `/ (root)` → Save.

## Direktlinks
Jedes Thema hat eine eigene Adresse, z. B. `…/#k5-g8`. Sie eignet sich für QR-Codes auf Arbeitsblättern. `…/#k5` öffnet direkt die Themen der Klasse 5.

## Inhalte ändern
Alle Sätze und Aufgaben für Klasse 5 stehen in `js/klasse5.js`. Die Schreibweise ist oben in der Datei erklärt.

## Dateien
- `js/pruefen.js` Auswertung (richtig, Schreibfehler, fast richtig, falsch)
- `js/klasse5-aufgaben.js` Zusatzaufgaben, eine Zeile je Aufgabe (Schreibweise steht oben in der Datei)
- `js/app.js` Bedienung · `js/world.js` 3D-Welt · `js/klasse5.js` Inhalte · `css/app.css` Gestaltung
- `vendor/` three.js (MIT) und Schrift Lexend (OFL), Lizenzen liegen bei

## Nach Änderungen
In `index.html` die Zahl hinter `?v=` bei allen Dateien erhöhen. Dann laden die iPads sicher die neue Fassung.
