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

## Änderungen V1.8
- Kurznotiz (privat, nicht in Bericht/CSV) und Markierung „Am PC nachtragen“ mit Filter.
- „💡 Vorschläge“ und „▸ Lücke“ an den Notizfeldern; Warnung bei offenen Lücken (___).
- Bericht: „Notizen nachträglich ergänzt am …“, wenn Notizen erst an einem späteren Kalendertag gespeichert wurden; CSV-Spalte Notizen_nachtraeglich_am.

## Änderungen V1.9
- Schnellmodus: blendet Aktive Zeit, Tätigkeit/Abbruchgrund, Linderung und Ereignisse aus (merkt sich die Einstellung); nichts wird vorbelegt.
- „Gestern prüfen“: Felder des letzten Eintrags (bis 7 Tage zurück) einzeln bestätigen; nichts vorausgewählt, Notizen und Auslöser werden nicht übernommen.
- Tätigkeiten und Abbruchgründe sind nach Häufigkeit der letzten 90 Tage sortiert.

## Änderungen V2.0
- Abgleich zwischen Geräten über eine Sync-Datei in OneDrive (Tab „Bericht & Backup“).
  - PC (Chrome/Edge): Datei einmal verbinden, danach „Jetzt abgleichen“ (liest und schreibt direkt).
  - Android/Browser ohne Dateizugriff: „Sync-Datei wählen & abgleichen“, danach „Ergebnis in OneDrive speichern“ und die alte Datei ersetzen.
  - Je Tag gilt die neuere Speicherung; bei Änderung auf beiden Geräten seit dem letzten Abgleich fragt die App. Gelöschte Tage werden über Löschmarken mitgelöscht.
  - Vor jedem Abgleich wird der Stand des Geräts gesichert („Letzten Abgleich rückgängig“).
  - Medikamenten-Katalog und Ereignisse werden nur ergänzt.
