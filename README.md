# Weihnachtsnoten - V.3.16

Eine eigenständige Web-App ohne API, Serverlogik, Anmeldung oder externe Bibliotheken.

## Nutzungsbedingungen

© Jörg Enders (Dezember 2026) · Kostenlose Nutzung. Die Nutzungsrechte sind in [LICENSE.txt](LICENSE.txt) und in der App beschrieben. Keine allgemeine Open-Source-Freigabe; gemeinfreie Inhalte, gesetzliche Rechte, GitHub-Nutzungsbedingungen und Drittanbieterlizenzen bleiben unberührt. Die Notenschrift Leland steht unter der [SIL Open Font License 1.1](Leland-OFL.txt). Die sechs Waldhorn-Einzeltonaufnahmen stehen unter [CC0 1.0](WALDHORN-SAMPLES-CC0.txt). Weitere Nachweise: [QUELLEN_UND_RECHTE.md](QUELLEN_UND_RECHTE.md).

## Direkt testen

`index.html` in einem aktuellen Browser öffnen. Die Notendarstellung und Waldhorn-Wiedergabe funktionieren auch lokal im Browser, ohne externe Dateien zu beziehen. Für die App-Installation und zuverlässige Offline-Nutzung über den Startbildschirm ist HTTPS (oder localhost als Entwicklungsumgebung) notwendig.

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

Beim ersten Online-Start wird über einen Service Worker das gesamte Programm inklusive der Melodien und sechs eingebetteten Waldhornaufnahmen lokal zwischengespeichert. Sobald „Offline verfügbar“ angezeigt wird, lässt sich die App im Flugmodus erneut öffnen. Lied, klingende Tonart, Transposition und Schlüssel werden nach jeder Änderung lokal gespeichert und beim Neustart wiederhergestellt. Die zuletzt gewählte Oktavverschiebung und das zuletzt gewählte Wiedergabetempo werden für jedes Lied einzeln gespeichert. Neue Lieder beginnen in der automatischen Oktavlage und mit ihrem Standardtempo. Das Löschen des Browser-Speichers oder bestimmte System-Bereinigungsmaßnahmen können die Offline-Kopie oder Einstellungen entfernen; nach Aktualisierung der Website bei bestehender Verbindung kann die Offline-Kopie wieder geladen werden.

## Funktionen und musikalische Festlegungen

- Die Startseite ist weihnachtlich in Tannengrün, Creme, Gold und Bordeaux gestaltet. Die Notenansicht bleibt neutral und kontrastreich.

- 78 alphabetisch sortierte Liedtitel aus 63 traditionellen Melodiefamilien. Alternativtitel nutzen die jeweils zugehörige Melodie, bei In dulci jubilo auch eine sprachspezifische historische Fassung.
- 15 klingende Tonarten einschließlich enharmonischer Varianten für das jeweilige Tongeschlecht (Dur/Moll) bzw. den dorischen Modus mit korrekten Vorzeichnungen.
- In der Notenansicht kann die Notengröße mit − und + zwischen 50 % und 150 % des automatisch eingepassten Notenblatts verändert werden. Ein Klick auf die Prozentanzeige setzt auf 100 % zurück. Die Zoomstufe wird gespeichert. Bis 100 % wird die komplette Melodie ohne Liedtext eingepasst; oberhalb von 100 % und mit Liedtext kann bei Bedarf gescrollt werden. Sehr breite Einzeltakte begrenzen die Vergrößerung, damit sie am Stück auf die verfügbare Breite passen. Die Oktavlage ändert sich nicht.
- Die klingende Tonart kann auch direkt im Dropdown in der Notenansicht geändert werden. Instrument, Schlüssel und Oktavlage bleiben erhalten.
- Die Transposition kann für alle 15 Tonbezeichnungen einschließlich enharmonischer Varianten ausgewählt werden. Die Auswahl gibt den klingenden Ton für ein notiertes C an. Die klingende Tonart bleibt beim Wechsel der Transposition unverändert.
- Beispiele: F notiert eine reine Quinte höher (moderne Hornnotation, auch im Bassschlüssel), C notiert klingend, B notiert einen Ganzton höher. Die Standardoktave liegt bei Cis/Des und D oberhalb, bei Es bis H (bzw. Ces) unterhalb des klingenden C; für anders oktavierende Instrumente kann die Oktavlage geändert werden.
- Der notierte Tonumfang verwendet die deutsche Oktavbezeichnung (z. B. c′, a′, c″; großes C, kleines c).
- Vier Notenschlüssel: Violin-, Bass-, Alt- und Tenorschlüssel. Der Altschlüssel markiert das c′ auf der dritten Linie, der Tenorschlüssel das c′ auf der vierten Linie (von unten).
- Die automatische Lage orientiert sich am jeweiligen Schlüssel; Bass liegt standardmäßig eine Oktave tiefer als Violine, Alt und Tenor verwenden eine dazwischenliegende Lage. Mit den 8↑/8↓-Tasten in der Notenansicht kann man die Lage um bis zu zwei Oktaven ändern. Diese Tasten verschieben auch den klingenden Tonumfang.
- Die Notendarstellung berücksichtigt Takt, Notenwerte, Balken, Vorzeichnungen, chromatische Abweichungen, Auflösungszeichen, Hilfslinien, Haltebögen und Pausen. Die Schlüssel, Notenköpfe, Taktziffern, Vorzeichen, Fähnchen und Pausen sind eingebettete Vektor-Glyphen aus der frei lizenzierten Musikschrift **Leland** (SIL Open Font License 1.1). Eine zusätzliche Schriftinstallation oder ein Webfont-Download sind nicht nötig. Lizenz und Copyright stehen in `Leland-OFL.txt` sowie im HTML selbst.
- Nach „Noten anzeigen“ wird Vollbild angefordert. Falls der Browser dies nicht unterstützt (insbesondere einige Apple-Geräte), bleibt das Notenblatt so groß wie möglich im Browser. Installierte Web-Apps sind auch dort ohne die normale Browsernavigation nutzbar.
- Größen und Zeilenumbrüche werden an den aktuellen Bildschirm angepasst, auch nach Drehen des Geräts. Wo die Screen-Wake-Lock-Schnittstelle verfügbar ist, wird der Bildschirm während der Notenansicht wach gehalten.

- Der Button **Text** in der Notenansicht blendet die erste Strophe silbengerecht unter den Noten ein bzw. aus. Weitere hinterlegte Strophen stehen unter dem Notenblatt. Die Auswahl wird lokal gespeichert. Bei 76 Titeln ist ein historischer Strophentext unterlegt. Bei den zwei deutschen Varianten des Gloria-Liedes wird aus rechtlichen Gründen nur der historische lateinische Kehrvers unterlegt; der Hinweis benennt die Einschränkung. Bögen für Melismen und Atemzeichen sind eigene praktische Spielhinweise.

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


### Version 1.13

„Kommet, ihr Hirten“: vollständige Gesangbuchmelodie nach EG 48 (Olmütz 1847), 3/4-Takt, 14 Takte einschließlich ausgeschriebener Wiederholung, Achtelmelismen, Atemzeichen und alle drei Strophen. Die übrigen 66 Titel bleiben unverändert.


### Version 1.14

„Hört der Engel helle Lieder“ und „Engel auf den Feldern singen“: traditionelle einstimmige Gesangbuchmelodie EG 54 mit 23 vollständigen Takten, ausgeschriebenen Wiederholungen und den charakteristischen Viertel-Gloria-Melismen. „Angels We Have Heard on High“: korrigierte kürzere englische Fassung (GLORIA/Barnes). Nur gemeinfreier lateinischer Kehrvers bei den deutschen Titeln.


### Version 1.15

„Hört der Engel helle Lieder“ bleibt in der vollständigen EG-54-Fassung der Version 1.14 enthalten. Bei „The First Noel“ sind Textunterlegung, Melismen und Atemzeichen phrasengerecht korrigiert, sodass die zusammengehörigen Achtelpaare durchgehend verbunden sind. In der gesamten App sind Taktverteilung und horizontale Notenpositionen unabhängig vom Textschalter. Liedtexte erhalten bei Bedarf kompaktere Schrift; zusätzlicher Platz wird nur vertikal geschaffen.


### Version 1.16

„We Wish You a Merry Christmas“ ist als traditionelle einstimmige Melodie mit historischem Text, Atemzeichen, Auftakt und drei weiteren Strophen hinzugefügt. „Ihr Kinderlein, kommet“ ist an drei Kadenzwendungen nach EG 43 melodisch korrigiert. Alle übrigen Melodien, Notenwerte und Layoutfunktionen bleiben unverändert.


### Version 1.17

We Wish You a Merry Christmas: Korrektur der letzten Melodiewendung nach mehreren übereinstimmenden traditionellen Singfassungen. In G-Dur lautet der letzte Auftakt a, gefolgt von h, a, a, g, g. Der restliche Melodieverlauf wurde notengetreu abgeglichen. Die übrigen 67 Liedtitel, alle Rhythmen, Textsilben und Atemzeichen sind unverändert.


### Version 1.18

Zehn neue Titel (insgesamt 78). Historische Texte und Melodien, eigene Spielatemzeichen und Melismen. Bei The Twelve Days of Christmas ist die vollständige zwölfte Strophe unterlegt, darunter die Strophen 1–11; bei Es ist für uns eine Zeit angekommen die Dreikönigsfassung aus Gassmann 1906 ohne jüngere geschützte Wintertexte. Die bisherigen 68 Titel bleiben unverändert.


### Version 1.19 – Adeste fideles

- „Herbei, o ihr Gläubigen“ und „O Come, All Ye Faithful“: Melodie, Taktwerte und Textunterlegung an der gängigen historischen Choralmelodie ausgerichtet. Atemzeichen nun an den Phrasenenden, nicht innerhalb von Wörtern oder Melismen.
- Vergleich: [Liederprojekt: Herbei, o ihr Gläubigen (Notenbild)](https://www.liederprojekt.org/medien/Notenbilder_2019/PNG_8c_1200px/31678.png). Eigenständiger Notensatz der historischen Melodie, keine Übernahme des modernen Notenbildes oder der Begleitung. Atemzeichen sind redaktionelle Vorschläge für Bläser.


### Version 1.20 – Einheitliche Liedtextgröße

Alle gesungenen Silben eines Liedes verwenden eine gemeinsame, an den engsten Notenabstand angepasste Schriftgröße (maximal 16 SVG-Einheiten). Die tatsächliche Schriftbreite wird gemessen; die Notenzeilen bleiben beim Ein- und Ausblenden des Textes gleich. Silben werden nicht horizontal gestaucht.


### Version 1.21 – Aufgeräumte Startseite

Die Oktavwahl auf der Startseite entfällt; jedes Öffnen der Notenansicht beginnt in der bisherigen automatischen Lage. Die Oktavtasten bleiben in der Notenansicht verfügbar. Die Autorenzeile steht rechts neben der Offline-Anzeige.


### Version 1.22 – Copyright und Nutzungsbedingungen

Die Startseite enthält einen Copyright-Hinweis und einen direkt öffnenden Dialog mit den Nutzungsbedingungen. Der identische Text steht in LICENSE.txt; die Drittanbieter- und Quellenhinweise bleiben unverändert.


### Version 1.23 – Untertitel und Titelzeile

Neuer Untertitel auf der Startseite. Zeichenunterlängen in der Liedtitelzeile bleiben sichtbar, ohne die Metazeile nach unten zu verschieben.


### Version 1.24 – Werkzeugleiste

Größere, einheitliche Symbole für Zurück, Oktavverschiebung, Zoom und Vollbild; kräftigere Text- und Prozentanzeigen, optisch gruppierte Oktav- und Zoomtasten. Unveränderte Funktionen und möglichst unveränderter Platzbedarf.


### Version 1.25 – Untertitel im Querformat

Der Untertitel steht im Querformat kompakt neben der Überschrift, im Hochformat unverändert darunter.


### Version 1.26 – Kompakte Werkzeugleiste

Oktave: zwei Pfeiltasten ohne Zahlenanzeige. Im Hochformat und bei schmalen Querformaten steht die Tonartwahl rechts neben dem Titel; die übrigen Werkzeuge stehen zusammen in einer Zeile.


### Version 1.27 – Flexible Werkzeugleiste

Im Querformat werden Liedtitel, Tonartwahl und Werkzeuge automatisch in einer Zeile angeordnet, wenn sie in die verfügbare Breite passen. Ansonsten wird die Werkzeuggruppe als Ganzes in eine zweite Zeile umgebrochen. Die Texte Auswahl und Klingend entfallen; die Prozentanzeige ist kompakter. Im Hochformat bleibt die zweizeilige Anordnung bestehen.


### Version 1.28 – Flexible Werkzeugleiste auch im Hochformat

Auch im Hochformat passen sich die beiden Gruppen an die verfügbare Breite an. Wenn sie gemeinsam in eine Zeile passen, stehen sie nebeneinander; andernfalls bleibt die zweite Zeile zentriert.


### Version 1.29 – Zoom mit dynamischem Notensatz

Die Zoomstufen von 50 bis 100 Prozent beziehen sich auf die automatisch eingepasste Notengröße. Die Notensysteme nutzen weiterhin die verfügbare Breite; die Takte werden bei jeder Zoomstufe neu auf die möglichst wenigen passenden Zeilen verteilt. Die Zeilenumbrüche bleiben beim Ein- und Ausblenden des Liedtextes unverändert.


### Version 1.30 – Optimale Liedtextgröße

Die einheitliche Schriftgröße der unterlegten Silben wird bei jeder Zoomstufe anhand ihrer tatsächlich gemessenen Breite maximiert. Freier Platz in den Notensystemen wird für den Text genutzt, ohne Taktumbrüche zu ändern. Die vertikalen Abstände richten sich nach der gewählten Schriftgröße.


### Version 1.31 – Zoom bis 150 % und Moll-Tonarten

Die Notengröße lässt sich bis 150 Prozent in 10-Prozent-Schritten vergrößern. Die Takte werden neu verteilt; zusätzliche Notenzeilen sind vertikal scrollbar. Der Liedtext wird wie bisher optimal eingepasst. Moll-Tonarten werden überall mit kleingeschriebenem Grundton angezeigt (a-Moll, fis-Moll usw.).


### Version 1.32 – Artikulationsbögen

Artikulationsbögen folgen jetzt den tatsächlichen Notenköpfen und Halsrichtungen einschließlich verbalkter Noten. Bei gemischten Halsrichtungen wird eine geeignete gemeinsame Bogenseite gewählt. Die Kurve berücksichtigt Notenköpfe, Hälse, Balken, Fähnchen und Vorzeichen; Fortsetzungen am Zeilenumbruch erhalten dieselbe Richtung. Liedtexte erhalten genügend vertikalen Abstand.


### Version 1.33 – Liedbezogene Oktavlage

Die manuelle Oktavverschiebung wird für jedes Lied getrennt im lokalen Browserspeicher gespeichert. Bei einem erstmals gewählten Lied wird die automatische Oktavlage verwendet; beim erneuten Aufrufen eines Liedes wird seine zuletzt gewählte Verschiebung wiederhergestellt.


### V.2.0 – Waldhorn-Wiedergabe

- Lautsprecherbutton rechts neben dem Liedtitel: Wiedergabe und Stopp in klingender Tonart und gewählter Oktavlage.
- Sechs echte Waldhorn-Einzeltonaufnahmen unter CC0, vollständig eingebettet und offline nutzbar.
- Kompaktes Metronom-Menü: 50–150 % in 5-Prozent-Schritten, Schnellwahl 75/100/125 %, je Lied gespeicherte Geschwindigkeit; Änderung auch während der Wiedergabe.
- Bordeauxrot-goldene Markierung der aktuellen Note oder Pause, synchron zur Audio-Uhr; Haltebögen werden als zusammenhängender Ton gespielt.
- Automatisches Mitscrollen zum aktuellen Notensystem bei vergrößerter oder längerer Ansicht.
- Die 78 Liedfassungen, Notenschlüssel, Transpositionen, bisherigen Notensatzfunktionen und Nutzungsrechte bleiben erhalten.


Korrektur V.2.0: Jingle Bells in der vertrauten Fassung mit vollständiger Strophe und zweimaligem Refrain; 32 Takte im 2/4-Takt, beide Schlusswendungen, korrigierte Texte und Atemzeichen. Quellen siehe QUELLEN_UND_RECHTE.md.

Korrektur V.2.0: Lasst uns froh und munter sein, Takt 6 (Refrainmelodie „tralalalala“) in üblicher Fassung.

V.2.0: Takt 6 von Lasst uns froh und munter sein auf Wunsch des Autors in C-Dur G–A–G–A–G, vier Achtel und eine Halbe.

V.2.0: Jingle Bells, Takt 13 auf Wunsch des Autors in C-Dur A–f–e–d, vier Achtel.


## V.3.0 – Akkorde für alle 78 Weihnachtslieder (Dezember 2026)

C7-Button in der Notenansicht: Akkordsymbole ein- und ausblenden. Ab V.3.13 entsprechen die angezeigten Akkorde der notierten Tonart (einschließlich der gewählten Transposition); die klingende Begleitung bleibt in der klingenden Tonart. Bei Moll- und dorischen Liedern werden die jeweiligen Skalen berücksichtigt. Deutscher Notenname H und B; dim = verminderter Dreiklang. Im Tempo-Menü lässt sich die synthetische, leise klavierartige Begleitung unabhängig von der Anzeige einschalten. Die fünf freigegebenen Pilot-Harmonisierungen bleiben unverändert. Identische Melodien haben identische Akkorde. Alle übrigen Sätze sind eigenständige traditionelle, möglichst gut spielbare Begleitharmonien: takt- und notengenau mit harmonischer Prüfung der Melodietöne und individuellen Kadenzen. Harmonische Varianten sind möglich; kein Anspruch auf Wiedergabe eines bestimmten historischen oder modernen Satzes. Es wurden keine fremden Notengrafiken, Begleitstimmen oder Musikaufnahmen übernommen. Melodie, Atemzeichen, Liedtext und übrige Funktionen der V.2.0 bleiben unverändert.

Vergleichsmaterial: 
- Singen im Advent (https://www.kinder-wollen-singen.de/sites/default/files/cc-weihnachtslieder.pdf; historische Melodien und CC0-Harmonisierungen).
- David Stone, Christmas Carol Song Sheets (https://www.chem.utoronto.ca/dstone/Carols/; als Vergleich, keine Übernahme seiner Blätter).
- Jürg Hochweber, 45 Weihnachtslieder mit Gitarrenakkorden (https://www.hochweber.ch/christmas/Weihnacht-Akkorde-gitarrenmelodie.pdf; als Vergleich, keine Übernahme seines Satzes).
- Hymnary, Greensleeves (https://hymnary.org/tune/greensleeves; historische Melodie).
- O Holy Night, historische Ballade von Adolphe Adam, Vergleich traditioneller Harmonieverläufe (https://guitarscribble.com/chord-sheets/o-holy-night).
- I Heard the Bells on Christmas Day, Waltham von J. B. Calkin (https://www.smallchurchmusic.com/2016/Score/IHeardTheBells-Waltham-Chords.pdf; Vergleich der historischen Harmoniefunktionen).
- Evangelische Choraltradition: O Heiland, reiß die Himmel auf und Es kommt ein Schiff, geladen (https://www.zentrum-verkuendigung.de/fileadmin/zentrum-verkuendigung/Downloaddatenbank/TEXTE_und_T%C3%96NE/T%C3%96NE-Reihe/T%C3%96NE_5_Kirchenlieder_im_Bass-Schl%C3%BCssel_Advent_und_Weihnachten.pdf; Melodievergleich).

Die Akkorddaten können in index.html unter const HARMONIES je Lied-ID bearbeitet werden. Pro Takt enthalten die Einträge [Notenereignisindex (ab 0), diatonische Stufe (0 bis 6), Akkordqualität, optionale chromatische Alteration in Halbtönen]. Akkorddarstellung und Wiedergabe greifen auf dieselben Daten zu.

Versionsregel von Jörg Enders: Nach V.3.0 bei jeder Änderung V.3.1, V.3.2 usw.; erst auf ausdrücklichen Wunsch zu V.4.0 wechseln. Bei jeder Änderung auch den Service-Worker-Cache-Namen aktualisieren.

## V.3.1 – Versionsanzeige und Aktualisierung
Die Versionsnummer entspricht der tatsächlich geladenen HTML-Fassung. Build-Aufgabe: Versionsnummer im HTML-Metafeld, sichtbaren statischen Label, VERSION.txt und Service-Worker-Cache gemeinsam aus derselben Release-Konstante erzeugen. Bei jeder Online-Navigation wird die HTTP-Cache-Kopie umgangen; der Service Worker prüft auf Aktualisierungen, auch wenn die App erneut sichtbar wird. Eine neue aktive Version wird auf der Startseite automatisch geladen; beim Spielen erst beim Zurückgehen zur Startseite. Offline bleibt die bereits installierte Fassung verfügbar. Bei einer älteren Installation gegebenenfalls einmal manuell neu laden.

## V.3.2 - Kompakte Werkzeugleiste
Zusammengehörige Funktionen sind gruppiert. Die Anordnung richtet sich nach der tatsächlich verfügbaren Breite: eine Zeile, wo möglich, sonst zwei. Bei sehr schmalen Ansichten bleiben Tempo und Vollbild im Zusatzmenü erreichbar. Die Melodie-, Akkord- und Audiodaten sind unverändert.

## V.3.3 – Süßer die Glocken nie klingen
Die traditionelle punktierte Volksweise im 6/8-Takt wurde anhand historischer Quellen und verbreiteter heutiger Melodiefassungen taktweise korrigiert. Die beiden Nacht-Phrasen sind ausgeschrieben; die charakteristische erniedrigte siebte Stufe bei „Engelein“ bzw. „heiligem“ ist berücksichtigt. Melodie, Atemzeichen, Textunterlegung, Akkorde und Wiedergabe stimmen überein. Alle übrigen Lieder bleiben unverändert.

## V.3.4 - Favoriten

Mit dem Stern rechts neben der Liedauswahl wird das ausgewählte Lied als Favorit gespeichert bzw. entfernt. Favoriten stehen in einer eigenen alphabetisch sortierten Gruppe vor den übrigen Liedern. Ohne Favoriten erscheint die bisherige alphabetische Liste. Die Liedauswahl und die übrigen Einstellungen bleiben beim Umsortieren erhalten. Die Favoriten werden geräte- und browserbezogen im lokalen Speicher abgelegt (auch offline und über App-Updates hinweg, sofern der Browser-Speicher nicht gelöscht wird). Keine Anmeldung oder Synchronisierung; sämtliche Noten und Begleitharmonien sind unverändert.

## V.3.5 - Süßer die Glocken nie klingen (überholt; siehe Korrektur V.3.7)

Die Fassung von V.3.3/V.3.4 enthielt falsche Melodietöne und wurde ersetzt. Die traditionelle Melodie in 16 Takten (6/8) entspricht nun der vom Nutzer angegebenen F-Dur-Fassung von Beth’s Notes; die Tonfolgen wurden außerdem mit dem gemeinfreien D-Dur-Notenblatt auf Wikimedia Commons abgeglichen. Eigener Notensatz, eigene Akkorde (I, IV, V7), keine Übernahme fremder Notengrafiken, Begleitsätze, Tonaufnahmen oder moderner Übersetzungen. Alle übrigen Lieder und Funktionen, einschließlich Favoriten, bleiben unverändert.

## V.3.6 - Sofortiger Offline-Start und einheitliches App-Symbol

Bei installierter App wird zuerst die gespeicherte HTML-Datei geladen. Der Service Worker aktualisiert die App im Hintergrund; bei einer neuen Version wird die Liedauswahl automatisch aktualisiert (beim Spielen erst nach Rückkehr zur Startseite). Die Waldhorn-Klangdatei wird separat offline zwischengespeichert und erst beim Abspielen in die App geladen. Dadurch ist die Startdatei wesentlich kleiner. Es gibt ein einheitliches geometrisches Achtelpaar als Logo, App-Icon und Startbild, ohne Abhängigkeit von Geräte-Schriften. Die Android-Systemanzeige kann das neue Icon erst nach Aktualisierung der installierten Web-App übernehmen. Alle Melodien, Akkorde, Favoriten und gespeicherten Einstellungen sind unverändert.

## V.3.7 - Süßer die Glocken nie klingen

Die V.3.5/V.3.6-Fassung enthielt trotz früheren Abgleichs noch Abweichungen zur tatsächlich im Browser dargestellten Notengrafik. Die C-Dur-Fassung von Beth’s Notes (16 Takte im 6/8-Takt; im Browser angezeigte Bilddatei 731 × 521 Pixel) ist nun ton- und rhythmusgetreu neu gesetzt: punktierte erste und gleichmäßige zweite Achtelgruppe, tiefer Grundton am Ende der Takte 5 und 13 mit folgendem Oktavsprung, punktierte Viertelpausen in 4, 8 und 16. Eigener Notensatz, eigene Akkorde, keine Übernahme fremder Notengrafiken, Begleitsätze oder moderner Übersetzungen. Alle anderen Melodien, App-Funktionen und Klangdaten sind unverändert.

## V.3.8 - Android-Liedauswahl und präzises App-Symbol

Android verwendet für die Liedauswahl eine eigene Liste mit festem, bündigem Textbereich, getrennten Favoritengruppen und Markierung des ausgewählten Lieds rechts. Der separate Favoritenstern bleibt auf der Startseite. Lange Liedtitel dürfen ohne wechselnde Einrückung umbrechen. Unter Windows und anderen nicht-Android-Browsern bleibt das gewohnte native Dropdown erhalten. Das App-Icon besteht nun aus einer einzigen zusammenhängenden Silhouette mit einem horizontalen Balken und stufenlos verbundenen Notenköpfen und Hälsen. Beide neuen PNG-Icons und die Startseite verwenden exakt dieselbe Kontur; die Übernahme des Startbildes kann beim installierten Android-WebAPK zeitverzögert erfolgen. Alle Melodien, Akkorde, Klangdaten und Einstellungen bleiben unverändert.

## V.3.9 - Einheitliches Logo

Das freigegebene Logo mit zwei unterschiedlich hohen roten Notenkoepfen, goldenen Haelsen und goldenen Balken auf dunkelgruenem Grund wird an allen Markenpositionen verwendet: auf der Startseite, als Browser-Favicon, als Apple-Touch-Icon und in den Manifest-Icons fuer App-Symbol und systemseitigen Startbildschirm. Die Icon-Dateien stammen aus derselben SVG-Kontur; auch die bisherigen Icon-Dateinamen enthalten ausschliesslich das neue Logo. Die App erhaelt einen neuen Offline-Cache und zeigt V.3.9 an. Auf bereits installierten Apps kann das Betriebssystem das Startsymbol noch zwischenspeichern. Bei Bedarf App-Verknuepfung neu installieren. Alle Lieder, Akkorde, Klangdaten und Einstellungen bleiben unveraendert.

## V.3.10 - Hört der Engel helle Lieder

Historische französische Weihnachtsmelodie (18. Jh.), in F-Dur aus der in Originalgröße überprüften Notengrafik des Lieder-Archivs neu gesetzt: https://www.lieder-archiv.de/lieder/solo1_600/200001.png . Mit ausgeschriebenen Wiederholungen und beiden Refrain-Schlüssen. EG 54 ist die zugehörige Gesangbuchfassung; der vollständige Ton-für-Ton-Abgleich mit der angefragten PDF war technisch nicht möglich, deshalb wird keine exakte Identität mit EG 54 behauptet. Weitere Vergleichsquelle: https://www.liederkiste.com/index.php?a=hoert-der-engel-helle-lieder&l=de . Keine Übernahme des neueren deutschen Strophentexts, von Notengrafiken oder mehrstimmigem Satz. Eigene Begleitakkorde und Atemzeichen. Die übrigen Lieder bleiben unverändert.

## V.3.11 - Gloria-Bindebögen

Die beiden langen Gloria-Bögen in Hört der Engel helle Lieder werden je Notenzeile als einzige glatte kubische Bézier-Kurve mit adaptiver Hindernisfreiheit gesetzt. Die Melodie, Artikulation, Akkorde, Texte, übrige Lieder und Gestaltung bleiben unverändert.

## V.3.12 - Morgen kommt der Weihnachtsmann

In Takt 5 und 7 erklingt je eine halbe Taktdauer Tonika, gefolgt von einer halben Taktdauer Subdominante (in C-Dur C und F). In Takt 4 und 12 sind die beiden zuvor gebogenen gleichen Viertel in einer halben Note zusammengefasst. Die vorhandenen Harmonien dieser Takte und deren Einsatz auf der dritten Zählzeit bleiben erhalten. Alle übrigen Inhalte bleiben unverändert.

## V.3.13 - Transponierte Akkordsymbole

In allen Liedern werden die Akkordsymbole jetzt in der notierten Tonart dargestellt. Beispiel: klingend C-Dur, Transposition F: C und F werden als G und C angezeigt. Notenschlüssel und Oktavlage ändern die Akkordbezeichnungen nicht. Die Waldhornwiedergabe und die optionale Begleitung erklingen unverändert in der gewählten klingenden Tonart.

## V.3.14 - Transpositionsbeschriftung

Unter dem Liedtitel steht jetzt beispielsweise "in F" statt "F", entsprechend auch bei allen anderen Transpositionen.

## V.3.15 - Morgen kommt der Weihnachtsmann

In Takt 5 auf Schlag 1 wird die Tonika auch bei unveränderter Harmonie erneut angezeigt. Die Akkordbezeichnung folgt der notierten Tonart. Wiedergabe und sonstige Akkorde bleiben unverändert.

## V.3.16 - O du fröhliche / O Thou Joyful

Takt 4 entspricht in beiden Sprachfassungen in Tonhöhe, Rhythmus und Atemzeichen genau Takt 2. Die jeweilige Textverteilung und der Silbenbindebogen sind angepasst. Die Akkorde bleiben unverändert.
