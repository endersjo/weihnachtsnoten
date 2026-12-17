# Weihnachtsnoten – Testversion 1.12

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

Beim ersten Online-Start wird über einen Service Worker das gesamte Programm inklusive der Melodien lokal zwischengespeichert. Sobald „Offline verfügbar“ angezeigt wird, lässt sich die App im Flugmodus erneut öffnen. Lied, klingende Tonart, Transposition, Schlüssel und Oktavlage werden nach jeder Änderung lokal gespeichert und beim Neustart wiederhergestellt. Das Löschen des Browser-Speichers oder bestimmte System-Bereinigungsmaßnahmen können die Offline-Kopie oder Einstellungen entfernen; nach Aktualisierung der Website bei bestehender Verbindung kann die Offline-Kopie wieder geladen werden.

## Funktionen und musikalische Festlegungen

- Die Startseite ist weihnachtlich in Tannengrün, Creme, Gold und Bordeaux gestaltet. Die Notenansicht bleibt neutral und kontrastreich.

- 67 alphabetisch sortierte Liedtitel aus 52 traditionellen Melodiefamilien. Alternativtitel nutzen die jeweils zugehörige Melodie, bei In dulci jubilo auch eine sprachspezifische historische Fassung.
- 15 klingende Tonarten einschließlich enharmonischer Varianten für das jeweilige Tongeschlecht (Dur/Moll) bzw. den dorischen Modus mit korrekten Vorzeichnungen.
- In der Notenansicht kann die Notengröße mit − und + zwischen 50 % und 100 % des automatisch eingepassten Notenblatts verändert werden. Ein Klick auf die Prozentanzeige setzt auf 100 % zurück. Die Zoomstufe wird gespeichert. Ohne Liedtext wird die komplette Melodie eingepasst; mit Liedtext kann gescrollt werden. Die Oktavlage ändert sich nicht.
- Die klingende Tonart kann auch direkt im Dropdown in der Notenansicht geändert werden. Instrument, Schlüssel und Oktavlage bleiben erhalten.
- Die Transposition kann für alle 15 Tonbezeichnungen einschließlich enharmonischer Varianten ausgewählt werden. Die Auswahl gibt den klingenden Ton für ein notiertes C an. Die klingende Tonart bleibt beim Wechsel der Transposition unverändert.
- Beispiele: F notiert eine reine Quinte höher (moderne Hornnotation, auch im Bassschlüssel), C notiert klingend, B notiert einen Ganzton höher. Die Standardoktave liegt bei Cis/Des und D oberhalb, bei Es bis H (bzw. Ces) unterhalb des klingenden C; für anders oktavierende Instrumente kann die Oktavlage geändert werden.
- Der notierte Tonumfang verwendet die deutsche Oktavbezeichnung (z. B. c′, a′, c″; großes C, kleines c).
- Vier Notenschlüssel: Violin-, Bass-, Alt- und Tenorschlüssel. Der Altschlüssel markiert das c′ auf der dritten Linie, der Tenorschlüssel das c′ auf der vierten Linie (von unten).
- Die automatische Lage orientiert sich am jeweiligen Schlüssel; Bass liegt standardmäßig eine Oktave tiefer als Violine, Alt und Tenor verwenden eine dazwischenliegende Lage. Mit der Oktavwahl und den 8↑/8↓-Tasten kann man die Lage um bis zu zwei Oktaven ändern. Diese Tasten verschieben auch den klingenden Tonumfang.
- Die Notendarstellung berücksichtigt Takt, Notenwerte, Balken, Vorzeichnungen, chromatische Abweichungen, Auflösungszeichen, Hilfslinien, Haltebögen und Pausen. Die Schlüssel, Notenköpfe, Taktziffern, Vorzeichen, Fähnchen und Pausen sind eingebettete Vektor-Glyphen aus der frei lizenzierten Musikschrift **Leland** (SIL Open Font License 1.1). Eine zusätzliche Schriftinstallation oder ein Webfont-Download sind nicht nötig. Lizenz und Copyright stehen in `Leland-OFL.txt` sowie im HTML selbst.
- Nach „Noten anzeigen“ wird Vollbild angefordert. Falls der Browser dies nicht unterstützt (insbesondere einige Apple-Geräte), bleibt das Notenblatt so groß wie möglich im Browser. Installierte Web-Apps sind auch dort ohne die normale Browsernavigation nutzbar.
- Größen und Zeilenumbrüche werden an den aktuellen Bildschirm angepasst, auch nach Drehen des Geräts. Wo die Screen-Wake-Lock-Schnittstelle verfügbar ist, wird der Bildschirm während der Notenansicht wach gehalten.

- Der Button **Text** in der Notenansicht blendet die erste Strophe silbengerecht unter den Noten ein bzw. aus. Weitere hinterlegte Strophen stehen unter dem Notenblatt. Die Auswahl wird lokal gespeichert. Bei 65 Titeln ist ein historischer Strophentext unterlegt. Bei den zwei deutschen Varianten des Gloria-Liedes wird aus rechtlichen Gründen nur der historische lateinische Kehrvers unterlegt; der Hinweis benennt die Einschränkung. Bögen für Melismen und Atemzeichen sind eigene praktische Spielhinweise.

## Melodiequellen

Die Lieder wurden als eigene einstimmige Notendaten umgesetzt, mit ausgewählten historischen Liedtexten; ohne moderne Begleitsätze oder fremde Notengrafiken. Die historischen Quellen und Hinweise zum Rechtsstatus sind in `QUELLEN_UND_RECHTE.md` dokumentiert.

## Aktualisieren / Erweitern

Die Melodien stehen im Abschnitt `SONGS` in `index.html` (diatonische Stufen relativ zum Grundton, Dauern in Sechzehntelnoten). Die Testversion ist speziell auf monophone Lieder mit 2/4-, 3/4-, 4/4-, 6/8-, 2/2-, 3/2-, 6/4- und 9/4-Takt, Auftakten, Standardnotenwerten, Dur-, Moll- und dorischen Tonarten ausgelegt. Bei Erweiterungen um weitere rhythmische Elemente (z. B. Triolen, Wiederholungszeichen, komplexe Taktwechsel oder zusätzliche Artikulationszeichen) muss der Notensatz ergänzt und geprüft werden.

Für eine neue Veröffentlichung die Dateien im gleichen Repository ersetzen und die Versionsnummer in `sw.js` erhöhen. Der Link bleibt gleich.


### Version 1.9

„Tochter Zion, freue dich“: einstimmige Gesangbuchmelodie nach EG 13, 2/2-Takt, korrekte Melismen, Textunterlegung und ausgeschriebene Wiederholung.


### Version 1.10

„O Tannenbaum“ und „O Christmas Tree“ haben Achtel-Auftakte und die gebräuchliche punktierte Rhythmik. In allen Liedern werden Balkengruppen an Atemzeichen unterbrochen; einzelne verbleibende Achtel- und Sechzehntelnoten erhalten Fähnchen.


### Version 1.11

67 Titel (20 neue, siehe Quellenverzeichnis), passende Dur-, Moll- bzw. dorische Tonartwahl, Textunterlegung, Atemzeichen und Melismen. Transpositionen bleiben wie bisher frei wählbar. Bei einem Wechsel des Liedes bleibt der Grundton möglichst erhalten; die Tonartwahl passt sich dem Tongeschlecht bzw. Modus an.


### Version 1.12

„Süßer die Glocken nie klingen“: übliche punktierte 6/8-Volksliedfassung mit ausgeschriebener Wiederholung, korrigierten Notenwerten, Atemzeichen, Silbenunterlegung und allen drei Strophen. Die übrigen 66 Titel bleiben unverändert.
