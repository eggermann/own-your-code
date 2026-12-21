# user-story · Quick start

Lokale Chrome-Extension für spielbare `ui-story-demo`-Markdown-Journeys. **Geführter Ablauf:** Du führst Aktionen aus, prüfst sichtbares Ergebnis und markierst Status. Extension klickt nicht selbst und erstellt keine Screenshots.

## In Chrome laden
1. `chrome://extensions` öffnen, Entwicklermodus einschalten.
2. **Entpackte Erweiterung laden** → den Ordner `ui-story-demo/assets/user-story` mit `manifest.json` auswählen.
3. Chrome-Erweiterungsmenü → **user-story** anklicken. Alternativ Details → Erweiterungsoptionen.
4. Beispiel ist geladen. **Open sample playground** öffnet lokales Übungs-Board in zweitem Tab.
5. Schritt ausführen, Beobachtung eintragen, **Mark verified** oder **Report failure** wählen. **Next step** navigiert ohne Ergebnis zu setzen.
6. **Export review .json** sichert Quelle, Schritte, Status, Notizen und Zeitstempel. **Save story .md** sichert Originalquelle.

## Eigene Story
- Mit `ui-story-demo` eine Datei nach Skill-Schema erstellen: `docs/review-stories/<feature>-ui-story.md`.
- **Import your story** → `.md` wählen oder Markdown einfügen → **Load pasted story**.
- Alle acht Abschnitte des Skills erforderlich. Journey-Schritte: `### 1. Titel` mit `- Intent:`, `- Action:`, `- Verify:`, `- Screenshot:`. Beispiel: [playground-ui-story.md](docs/review-stories/playground-ui-story.md).
- Case Inventory als einfache dreispaltige Markdown-Tabelle. Parser unterstützt diesen Teil des Formats; kein allgemeiner Markdown-Renderer. HTML, Links und Befehle erscheinen als Text.
- Neue Story oder **Load sample story** ersetzt aktuellen Lauf. Vorher exportieren. Ein aktiver Lauf, kein Archiv; JSON-Import noch nicht implementiert.

## Entwickeln
Chrome nutzt den Ordner, aus dem die Erweiterung geladen wurde. Eine bereits aus einem anderen Ordner geladene Kopie übernimmt Änderungen hier nicht automatisch.

Kein Build, keine Installation von Abhängigkeiten nötig. Dateien bearbeiten; unter `chrome://extensions` Erweiterung neu laden, dann Player-Tab neu laden.

```sh
# Vom Stammverzeichnis des Skills-Repos aus
cd ui-story-demo/assets/user-story
npm run check
npm run preview
```

Preview: [http://127.0.0.1:5199/player.html](http://127.0.0.1:5199/player.html). Gleiche Oberfläche; benutzt Browser-localStorage statt Chrome-Extension-Speicher. Preview beweist weder Extension-Installation noch Toolbar-Start. Preview und Extension haben getrennte Daten. Server mit Ctrl+C beenden.

## Grenzen und Sicherheit
- Nur `storage`-Berechtigung; keine Host-Berechtigungen, Content-Scripts, Telemetrie oder Server.
- Import liest nur ausgewählte Datei. Markdown ist Text; keine automatische Ausführung von Aktionen/Befehlen.
- Lokaler Speicher enthält Story und Notizen unverschlüsselt im Browserprofil. Keine Geheimnisse eintragen. Export enthält gesamte Quelle + Notizen.
- Schritte sind manuell gemeldet. Case Inventory bleibt Quelltext-Status; keine automatische Ableitung von Testabdeckung.
- Nur einen Player-Tab bearbeiten: mehrere Tabs können denselben aktuellen Lauf überschreiben.
- Keine automatischen Screenshots, Hintergrundsteuerung, DOM-Overlays, Übersetzungen oder Browser-Test-Suite. Fehlende Infrastruktur wird sichtbar dokumentiert.
- Lokales Demo-Board darf geändert/zurückgesetzt werden. Bei eigenen Stories deren Sicherheitsgrenzen beachten.

## Nächster Codex-Start
Dieses Projektverzeichnis auswählen. Auftrag: „Lies QUICKSTART.md und docs/review-stories/user-story-player-ui-story.md; spiele vorhandene Journey sichtbar ab.“

Chrome-Referenz: [Action API](https://developer.chrome.com/docs/extensions/reference/api/action), [Service worker events](https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/events).
