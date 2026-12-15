# LimLog (PWA)

Offline-Logbuch. Alle Daten liegen nur im Browser-Speicher des jeweiligen Geräts (localStorage).

## Dateien
index.html · manifest.webmanifest · sw.js · icons/

## Update veröffentlichen
1. index.html ändern.
2. In sw.js `VERSION` erhöhen (z. B. limlog-v1.7.1), sonst bleibt der alte Cache aktiv.
3. Committen und pushen. Die App zeigt beim nächsten Öffnen „Neue Version verfügbar".

## Hinweise
- Jeder Ursprung (Adresse/Port) hat eigenen Speicher: Daten von file:// oder localhost:8000 sind unter https://NAME.github.io/REPO/ nicht vorhanden -> JSON-Backup exportieren und dort importieren.
- Browserdaten löschen entfernt das Logbuch: regelmäßig JSON-Backup exportieren.

## Änderungen V1.7
- Migräne-/Kopfschmerz-Slider in Schritt 1 entfernt (Kopfschmerz weiter in Schritt 3).
- Auslöser getrennt: Kognitiv, Bildschirm, Sozial, Reize, Stress, Arzttermin, Behörde. Alte kombinierte Einträge werden beim Laden automatisch aufgeteilt.
- Bericht: Belastungsblock-Verteilung und Auslöser zeilenweise.
- Neuer Tab „Ausfüllhilfe“ mit Formulierungsbeispielen.
