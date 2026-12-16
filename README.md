# Weihnachtsnoten – Testversion 1.1

Eine eigenständige Web-App ohne API, Serverlogik, Anmeldung oder externe Bibliotheken.

## Direkt testen

`index.html` in einem aktuellen Browser öffnen. In dieser lokalen Vorschau sind die Melodien, Transpositionen, Notenschlüssel und die Notendarstellung schon vollständig funktionsfähig. Für die App-Installation und zuverlässige Offline-Nutzung über den Startbildschirm ist HTTPS (oder localhost als Entwicklungsumgebung) notwendig.

## Auf GitHub Pages veröffentlichen

1. Neues öffentliches Repository (z. B. `horn-weihnachtslieder`) anlegen.
2. Alle Dateien **aus dem ZIP-Archiv** direkt in die Wurzel des Repositorys hochladen; nicht das ZIP selbst und nicht einen zusätzlichen Unterordner.
3. Auf GitHub **Settings → Pages**, unter *Build and deployment* die Quelle *Deploy from a branch* und anschließend den Branch `main` sowie `/ (root)` auswählen. Speichern.
4. Die angezeigte HTTPS-Adresse (typisch: `https://BENUTZERNAME.github.io/horn-weihnachtslieder/`) öffnen.

Es ist keine Kompilierung erforderlich. Unter GitHub Free sind öffentliche Repositories für GitHub Pages verfügbar. Die veröffentlichte App ist öffentlich abrufbar. Die Daten bleiben lokal; es werden keine Nutzungsdaten in einem Backend der App verarbeitet.

## Installation

- **Android:** Chrome, Website öffnen, Menü ⋮ → *App installieren* bzw. *Zum Startbildschirm hinzufügen*. Je nach Browser erscheint auch der Installieren-Button in der App.
- **iPad/iPhone:** Safari, Teilen-Menü → *Zum Home-Bildschirm* (ggf. *Als Web-App öffnen*). Nutzung im Browser ebenfalls möglich.
- **Windows:** Edge oder Chrome, Website öffnen und über das App-/Installationssymbol in der Adressleiste bzw. das Browsermenü installieren.
- **macOS:** Moderner Browser; in geeigneten Safari-Versionen über *Zum Dock hinzufügen*.

Beim ersten Online-Start wird über einen Service Worker das gesamte Programm inklusive der Melodien lokal zwischengespeichert. Sobald „Offline verfügbar“ angezeigt wird, lässt sich die App im Flugmodus erneut öffnen. Die Einstellung und die zuletzt gewählte Oktave werden lokal gespeichert. Das Löschen des Browser-Speichers oder bestimmte System-Bereinigungsmaßnahmen können die Offline-Kopie entfernen; nach Aktualisierung der Website bei bestehender Verbindung kann sie wieder geladen werden.

## Funktionen und musikalische Festlegungen

- Zwei alphabetisch sortierte Lieder.
- 15 klingende Dur-Tonarten einschließlich enharmonischer Varianten und vollständiger Vorzeichnungen.
- Die klingende Tonart kann auch direkt im Dropdown in der Notenansicht geändert werden. Instrument, Schlüssel und Oktavlage bleiben erhalten.
- **F bedeutet Horn in F:** Der notierte Ton liegt eine reine Quinte über dem klingenden Ton (moderne Schreibweise, auch im Bassschlüssel). Bei einem Wechsel von C zu F bleibt die klingende Lage unverändert.
- **C bedeutet klingend:** keine Instrumententransposition.
- Die automatische Lage orientiert sich am jeweiligen Schlüssel; Bass liegt standardmäßig eine Oktave tiefer als Violine. Mit der Oktavwahl und den 8↑/8↓-Tasten kann man die Lage um bis zu zwei Oktaven ändern. Diese Tasten verschieben auch den klingenden Tonumfang.
- Die Notendarstellung berücksichtigt Takt, Notenwerte, Balken, Vorzeichnungen, chromatische Abweichungen, Auflösungszeichen, Hilfslinien und Pausen. Die Schlüssel, Notenköpfe, Taktziffern, Vorzeichen, Fähnchen und Pausen sind eingebettete Vektor-Glyphen aus der frei lizenzierten Musikschrift **Leland** (SIL Open Font License 1.1). Eine zusätzliche Schriftinstallation oder ein Webfont-Download sind nicht nötig. Lizenz und Copyright stehen in `Leland-OFL.txt` sowie im HTML selbst.
- Nach „Noten anzeigen“ wird Vollbild angefordert. Falls der Browser dies nicht unterstützt (insbesondere einige Apple-Geräte), bleibt das Notenblatt so groß wie möglich im Browser. Installierte Web-Apps sind auch dort ohne die normale Browsernavigation nutzbar.
- Größen und Zeilenumbrüche werden an den aktuellen Bildschirm angepasst, auch nach Drehen des Geräts. Wo die Screen-Wake-Lock-Schnittstelle verfügbar ist, wird der Bildschirm während der Notenansicht wach gehalten.

## Melodiequellen

Die Melodien wurden als eigene einstimmige Notendaten umgesetzt, ohne Text oder moderne Begleitsätze. Beide sind gemeinfrei und die verwendeten Referenz-Notensätze werden als CC0 angeboten:

- „Alle Jahre wieder“: Philipp Friedrich Silcher (1789–1860), Fassung aus *Zwölf Kinderlieder*; Referenz: https://www.kinder-wollen-singen.de/lieder/alle-jahre-wieder/
- „Kling, Glöckchen, klingelingeling“: überlieferte Melodie, gedruckt 1873; Referenz: https://www.kinder-wollen-singen.de/lieder/kling-gloeckchen-klingelingeling/

## Aktualisieren / Erweitern

Die Melodien stehen im Abschnitt `SONGS` in `index.html` (diatonische Stufen relativ zum Dur-Grundton, Dauern in Sechzehntelnoten). Die Testversion ist speziell auf monophone Lieder mit einfachem geradem Takt, Standardnotenwerten und Dur-Tonarten ausgelegt. Bei Erweiterungen um weitere rhythmische Elemente (z. B. Triolen, Auftakte, Wiederholungszeichen oder Haltebögen) muss der Notensatz ergänzt und geprüft werden.

Für eine neue Veröffentlichung die Dateien im gleichen Repository ersetzen und die Versionsnummer in `sw.js` erhöhen. Der Link bleibt gleich.
