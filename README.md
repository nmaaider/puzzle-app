# puzzle-app
puzzle

# FotoPuzzle

Eine responsive Puzzle-Web-App in HTML, CSS und JavaScript. Eigene Fotos oder lokal erzeugte Landschaftsmotive lassen sich in 4 bis 64 echte, ineinandergreifende Puzzleteile zerlegen.

## Starten

Öffne `index.html` in einem aktuellen Browser. Es sind keine Abhängigkeiten oder Build-Schritte erforderlich.

## Bedienung

Ziehe Teile mit Maus oder Touch auf die passende Stelle. Richtige Teile rasten ein. Alternativ kannst du ein Teil und dann ein Feld auswählen. Tipps und die Bildvorlage helfen beim Lösen.

Fotos werden lokal im Browser verarbeitet und quadratisch zugeschnitten. Die Motive werden mit Canvas gezeichnet, ohne externen KI-Dienst.

## Aufbau

- `index.html`: Benutzeroberfläche, Spiel und Motivgenerator
- `manifest.json`: Web-App-Metadaten
- `icon.png`: App-Symbol

Der JavaScript-Code wurde auf Syntaxfehler geprüft; praktische Tests auf verschiedenen Mobilgeräten stehen noch aus.
