import type { LandingBundle, LandingPage } from "../types";

const chrome = {
  htmlLang: "de",
  langName: "Deutsch",
  tagline: "Kein Quadrat. Nur ein Code.",
  openApp: "Generator öffnen",
  demoTitle: "Was in diesem Code steckt",
  faqTitle: "Kurz das Wichtigste",
  guidesTitle: "Weitere Anleitungen",
  hubTitle: "Ratgeber zu QR-Codes und Barcodes",
  hubLede: "Praxisnahe Ratgeber: Gast-WLAN, Logo im Code, statisch oder dynamisch, Barcode-Typen und Produktkennzeichnung.",
  groupQr: "QR",
  groupBarcode: "Barcode",
  filterAll: "Alle",
  footerNote: "Die Codes entstehen vollständig im Browser — Adressen, Passwörter und Beträge werden nirgendwohin gesendet.",
  breadcrumbHome: "QR-Code-Generator",
  langSwitchLabel: "Sprache der Seite",
  footerAuthor: "Qrix — QR-Code-Generator",
};

const pages: LandingPage[] = [
  {
    slug: "wlan-qr-code",
    title: "WLAN-QR-Code: Gäste verbinden sich selbst",
    description:
      "WLAN-QR-Code für Gäste: Format WIFI:, Maskierung der Sonderzeichen, verborgenes Netz und die Fehler, bei denen die Kamera keine Verbindung anbietet.",
    h1: "WLAN-QR-Code: Gäste verbinden sich ohne Passwort auf dem Zettel",
    lede: "Man hält die Handykamera darauf, und das System schlägt die Verbindung zum Netz von selbst vor. Niemand diktiert das Passwort, klebt es auf einen Aufkleber oder fragt Buchstabe für Buchstabe nach.",
    demo: {
      value: "WIFI:T:WPA;S:Coffee Lab;P:espresso2026;;",
      label: "Verschlüsselungstyp, Netzname und Passwort — alles im Code",
    },
    sections: [
      {
        heading: "So funktioniert es",
        paragraphs: [
          "Im QR-Code steht eine Zeichenkette im Format WIFI:. Sie hat vier Felder: Verschlüsselungstyp (T), Netzname (S), Passwort (P) und das Kennzeichen für ein verborgenes Netz (H). Das Telefon liest sie aus und trägt die Werte in den Verbindungsdialog des Systems ein — eine App und eine Internetverbindung sind dafür nicht nötig, alle Angaben stecken bereits im Bild.",
          "Deshalb funktioniert so ein Code dauerhaft: Er verweist nicht auf eine Website, hängt von keinem Hosting ab und öffnet sich auch nach einem Anbieterwechsel weiter. Kaputtgehen kann er nur physisch — durch Sonne, Wasser oder einen zu kleinen Druck.",
        ],
      },
      {
        heading: "Zeichen, die den Code zerstören",
        paragraphs: [
          "Im Format WIFI: gelten Semikolon, Doppelpunkt, Komma, Backslash und doppeltes Anführungszeichen als Trennzeichen. Enthält das Passwort eines davon, muss das Zeichen mit einem Backslash maskiert werden — sonst schneidet das Telefon das Passwort am Trennzeichen ab und die Verbindung scheitert.",
          "In Qrix läuft die Maskierung automatisch nach Standard: Ein Passwort wie `coffee;2026` zerlegt den Code nicht in zwei Teile. Dasselbe gilt für Kyrillisch im Netznamen — es wird in UTF-8 kodiert und von Telefonen problemlos gelesen.",
        ],
      },
      {
        heading: "Wo er hingehört",
        paragraphs: [
          "Empfangstheke, Tisch im Café, Besprechungsraum, Gäste-WLAN in der Wohnung für Freunde, Wartebereich im Salon. Der Code hängt am besten neben der Steckdose oder an einer gut sichtbaren Stelle am Eingang — dort, wo das Telefon schon in der Hand ist.",
          "Für Druck nehmen Sie SVG: Es wird beim Vergrößern nicht unscharf und lässt sich in jeder Größe drucken. Für Bildschirm oder Messenger reicht PNG. Die kleinste Seitenlänge liegt beim Druck bei etwa 2 Zentimetern, sonst erfasst die Kamera die Module nicht mehr.",
        ],
      },
      {
        heading: "Was man wissen sollte",
        paragraphs: [
          "Ein QR-Code verschlüsselt das Passwort nicht: Wer ihn sieht, kommt ins Netz. Hängen Sie deshalb keinen Code für das Hauptnetz auf — legen Sie ein eigenes Gast-SSID an, dessen Passwort sich mit einem Handgriff ändern lässt, ohne die Arbeitsgeräte neu einzurichten.",
          "Und geben Sie dem Gastnetz keinen Zugriff auf lokale Ressourcen: Drucker, NAS, Kameras. Der QR-Code löst die Aufgabe „schnell verbinden“, nicht die Aufgabe „sicher verbinden“.",
        ],
      },
    ],
    faq: [
      {
        q: "Braucht man Internet, um sich über den Code zu verbinden?",
        a: "Nein. Die Netzdaten liegen im Code selbst, das Telefon muss nichts nachladen. Internet gibt es erst nach der Verbindung.",
      },
      {
        q: "Was ist, wenn das Passwort geändert werden muss?",
        a: "Ein statischer Code muss neu gedruckt werden. Deshalb legt man das Gastnetz getrennt an: Ein neues Passwort dafür ist günstiger, als alle Schilder im Haus neu zu machen.",
      },
      {
        q: "Warum erkennt die Kamera den Code, schlägt aber keine Verbindung vor?",
        a: "Meist fehlt im Code der Verschlüsselungstyp oder er ist falsch. Zweite Möglichkeit: Der Code ist zu klein oder beschädigt — das Telefon liest die Adresse, zerlegt aber die Zeile WIFI: nicht. Prüfen Sie den Code vor dem Druck mit einem Scanner.",
      },
      {
        q: "Kann ein Code mehrere Netze enthalten?",
        a: "Nein, ein Code steht für ein Netz. Für zwei Netze braucht es zwei Codes oder eine Anleitungsseite mit Link.",
      },
    ],
    cta: "WLAN-Code erstellen",
    ctaHref: "/?type=wifi",
  },
  {
    slug: "qr-code-mit-logo",
    title: "QR-Code mit Logo: Marke im Code, nicht darauf",
    description:
      "Wie ein QR-Code mit Logo lesbar bleibt: Module ausschneiden statt Bild darüberlegen, Fehlerkorrektur, sinnvolle Logogröße und das Logo als Vektor im SVG.",
    h1: "QR-Code mit Logo: die Marke im Code, nicht darüber",
    lede: "Das Logo liegt nicht obenauf — die Module darunter sind ausgeschnitten, ringsum bleibt ein sauberer Rand, und der Code ist auf dem Scanner weiterhin lesbar.",
    demo: {
      value: "https://qr-ix.com/",
      label: "Link zum Generator — das Logo ist aus den Modulen ausgeschnitten, nicht aufgelegt",
    },
    sections: [
      {
        heading: "Warum ein Bild darüber nicht funktioniert",
        paragraphs: [
          "Ein QR-Code ist ein Raster aus Modulen, und jedes Quadrat trägt Datenbits und Steuerinformationen. Legt man ein Bild über einen Teil der Module, gehen Daten verloren. Die Fehlerkorrektur rettet einiges: Auf Stufe H verkraftet der Code den Verlust von bis zu 30 % der Fläche, aber blind ist die Grenze schnell überschritten — besonders bei kurzen Links mit weniger Modulen.",
          "Ein Logo „einfach mittig in den Editor zu setzen“ ist deshalb ein Glücksspiel. Mal liest es sich, mal nicht, und geprüft wird das meist erst nach dem Druck der Auflage.",
        ],
      },
      {
        heading: "Wie Qrix das macht",
        paragraphs: [
          "Die Module unter dem Logo werden nicht überdeckt, sondern aus dem Code ausgeschnitten, und das Muster ringsum wird mit sauberem Rand neu berechnet. Ändern Sie Größe, Abstand oder Rundung, wird die freigestellte Fläche ebenfalls neu berechnet.",
          "Wird das Logo für die gewählte Korrekturstufe zu groß, warnt die Oberfläche vor dem Export und nicht danach. Das ist keine Garantie für jeden Scanner der Welt, beseitigt aber den häufigsten Weg, einen Code zu ruinieren.",
        ],
      },
      {
        heading: "Größe und Fehlerkorrektur",
        paragraphs: [
          "Halten Sie das Logo bei etwa einem Viertel der Codefläche und verwenden Sie Korrektur H. Ein kontrastreiches Logo ohne feine Details ist besser: Auf einem kleinen Display oder einem billigen Scanner verschmelzen dünne Linien.",
          "Prüfen Sie den fertigen Code auf zwei bis drei Telefonen und bei schlechtem Licht. Ein schöner Code, der draußen nicht gelesen wird, ist nur ein Bild.",
        ],
      },
      {
        heading: "Das Logo bleibt Vektor",
        paragraphs: [
          "Ein SVG-Logo wird mit echten Pfaden in die Datei eingebettet, nicht als Rasterfläche. In Figma und Illustrator öffnet sich der Code als Vektor: Er lässt sich auf Schildergröße vergrößern, ohne Qualität zu verlieren.",
          "Das Logo kommt aus Ihrer Datei und wird im Browser verarbeitet — es geht nicht an einen Server. Das zählt, wenn darin eine noch unveröffentlichte Marke steckt oder Rechte Dritter betroffen sind.",
        ],
      },
    ],
    faq: [
      {
        q: "Wie groß darf das Logo sein?",
        a: "Praktische Grenze ist etwa ein Viertel der Codefläche bei Korrektur H. Darüber steigt das Risiko, dass ein billiger Scanner nicht mitkommt — besonders bei einem kurzen Link.",
      },
      {
        q: "Ist Korrektur H Pflicht?",
        a: "Bei einem Code mit Logo ja, das ist das sinnvolle Minimum. H stellt bis zu 30 % beschädigter Fläche wieder her, Q bis zu 25 %.",
      },
      {
        q: "Kann ich ein eigenes Logo hochladen?",
        a: "Ja, PNG oder SVG bis 1 MB. Die Datei wird lokal im Browser verarbeitet und nirgendwohin gesendet.",
      },
      {
        q: "Was tun, wenn der Code mit Logo nicht gelesen wird?",
        a: "Logo verkleinern, die Ruhezone um den Code vergrößern und die Korrektur auf H erhöhen. Hilft das nicht, nehmen Sie die dekorative Modulform heraus — auch sie kostet Fläche.",
      },
    ],
    cta: "Logo in den Code setzen",
    ctaHref: "/",
  },
  {
    slug: "bitcoin-qr-code",
    title: "Bitcoin-QR-Code: Adresse, Betrag und Label",
    description:
      "QR-Code für Bitcoin nach BIP-21: Adresse, Betrag, Label und message. Wie die Wallet den Betrag einsetzt und warum Genauigkeit wichtiger ist, als es scheint.",
    h1: "Bitcoin-QR-Code: Adresse, Betrag und Label nach BIP-21",
    lede: "Die Wallet trägt Adresse und Betrag selbst ein — niemand tippt die Adresse ab und vertut sich bei den Nullen.",
    demo: {
      value: "bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq?amount=0.015&label=Coffee%20Lab",
      label: "Adresse, Betrag von 0.015 BTC und Empfängerlabel — nach Standard BIP-21",
    },
    sections: [
      {
        heading: "Was im Code steht",
        paragraphs: [
          "Eine Zahlungsanforderung in Bitcoin beschreibt der Standard BIP-21: Schema bitcoin:, Adresse und nach dem Fragezeichen die Parameter. amount setzt den Betrag, label den Namen des Empfängers, message einen freien Text, den der Zahler sieht.",
          "Der Betrag steht in BTC als Dezimalbruch, nicht in satoshi. Das ist eine häufige Fehlerquelle: Ein „nach Augenmaß“ gebauter Code setzt den Betrag um den Faktor hundert Millionen zu hoch oder zu niedrig an.",
        ],
      },
      {
        heading: "Genauigkeit des Betrags",
        paragraphs: [
          "0.015 BTC lässt sich in binärer Gleitkomma-Arithmetik nicht exakt darstellen, ein naiver Umrechnungsschritt ergibt 0.01499999. In Qrix läuft die Umrechnung über BigInt, und im Code steht genau das, was Sie eingegeben haben.",
          "Bei Kryptowährungen ist das kein Pedantismus: Eine Abweichung um ein satoshi heißt, dass die Wallet einen anderen Betrag zeigt als vereinbart, und die Zahlung muss von Hand abgeglichen werden.",
        ],
      },
      {
        heading: "Verschiedene Netze, verschiedene Schemata",
        paragraphs: [
          "Bitcoin, Litecoin und Dogecoin nutzen BIP-21. Ethereum nutzt ERC-681, dort wird der Betrag in wei gerechnet. Solana nutzt Solana Pay, TON ein eigenes Schema in Nanotonen. Ein universelles „einfach Adresse und Betrag“ gibt es nicht — deshalb setzen Codes aus Diensten, die eine Vorlage über alles stülpen, oft keinen Betrag ein.",
          "Qrix baut das Schema für jedes Netz einzeln und prüft das Adressformat: base58, bech32, hex. Bei Token wie USDT landet nur die Adresse im Code — Netz und Contract erkennt die Wallet selbst.",
        ],
      },
      {
        heading: "Was der QR-Code nicht löst",
        paragraphs: [
          "Der Code enthält Adresse und Betrag — mehr nicht. Private Schlüssel kommen darin nicht vor, und eine Signatur lässt sich über einen QR-Code nicht fälschen. Schutz vor einer ausgetauschten Adresse ist er aber auch nicht: Wer Zugriff auf Ihre Druckvorlage hat, kann den ganzen Code ersetzen.",
          "Deshalb prüft man die ersten und letzten Zeichen der Adresse weiterhin mit den Augen und kontrolliert bei größeren Beträgen die Adresse in der Wallet selbst. Der QR-Code nimmt Tippfehler weg, ersetzt aber keine Aufmerksamkeit.",
        ],
      },
    ],
    faq: [
      {
        q: "Geht ein Code ohne Betrag?",
        a: "Ja. Dann setzt die Wallet nur die Adresse ein, und der Zahler gibt den Betrag selbst ein — praktisch für Spenden und Trinkgeld.",
      },
      {
        q: "Warum öffnet die Wallet die Adresse, setzt aber keinen Betrag ein?",
        a: "Wahrscheinlich passt das Schema nicht zum Netz: etwa BIP-21 für ein Netz, das ihn nicht unterstützt, oder ein Betrag in satoshi statt in BTC.",
      },
      {
        q: "Ist es sicher, so einen Code zu veröffentlichen?",
        a: "Ja. Im Code stehen nur eine öffentliche Adresse und ein Betrag. Private Schlüssel, Seed-Phrase und Passwörter kommen darin nie vor.",
      },
      {
        q: "Wird Lightning unterstützt?",
        a: "Nein. Blitzzahlungen nutzen das eigene Format BOLT11, das ist ein anderes Schema, und ein normaler Bitcoin-Code ersetzt es nicht.",
      },
    ],
    cta: "Bitcoin-Code erstellen",
    ctaHref: "/?type=crypto&coin=btc",
  },
  {
    slug: "qr-code-svg",
    title: "QR-Code als SVG: ein Vektor für den Druck",
    description:
      "Warum für Druck und Layout SVG statt PNG zählt: ein Vektorpfad statt hundert Ebenen und echte Löcher in den Markern. Dazu die Anforderungen an den Druck.",
    h1: "QR-Code als SVG: ein Vektor für Druck und Layout",
    lede: "Der ganze Code ist ein einziger Vektorpfad. In Figma und Illustrator ist das ein Objekt, das sich auf Schildergröße skalieren lässt, ohne Qualität zu verlieren.",
    demo: {
      value: "https://example.com/poster",
      label: "Link für das Drucklayout — der Code bleibt in jeder Größe Vektor",
    },
    sections: [
      {
        heading: "Warum nicht PNG",
        paragraphs: [
          "PNG ist ein Raster: ein Pixelgitter fester Größe. Auf dem Bildschirm sieht es in Ordnung aus, beim Vergrößern im Layout oder im Druck werden die Modulkanten unscharf und feine Elemente verschmelzen. Der Scanner braucht klare Kanten, keine Glättung.",
          "Für Visitenkarte und Flyer reicht oft ein PNG mit 1000 Pixeln. Für Banner, Schild oder Verpackung braucht es einen Vektor — sonst nimmt die Druckerei die Datei nicht an oder druckt Matsch.",
        ],
      },
      {
        heading: "Ein Pfad statt hundert Ebenen",
        paragraphs: [
          "Im Export von Qrix sind Module, Markerkonturen und Suchmuster in einem einzigen path-Element mit der Füllregel `nonzero` zusammengefasst. Die Innenkonturen der Marker laufen gegen den Uhrzeigersinn und ergeben echte Löcher statt weißer Flicken.",
          "Der Unterschied in der Praxis: In Illustrator und Figma öffnet sich die Datei als ein Objekt. Es lässt sich einfärben, skalieren und über ein Layout legen, ohne hundert einzelne Quadrate auseinanderzunehmen.",
        ],
      },
      {
        heading: "Anforderungen an den Druck",
        paragraphs: [
          "Lassen Sie eine Ruhezone um den Code — mindestens vier Module, besser mehr. Drucken Sie nicht auf Glanzpapier, Folie oder dunklem Grund: Reflexe und geringer Kontrast zerstören die Lesbarkeit schneller als Fehler in den Daten.",
          "Die kleinste Größe auf Papier liegt bei etwa 2 Zentimetern Seitenlänge, bei langen Links mehr. Prüfen Sie das Layout auf einem echten Drucker und scannen Sie aus der Entfernung, aus der Menschen den Code scannen werden.",
        ],
      },
      {
        heading: "Auch die Beschriftung bleibt Vektor",
        paragraphs: [
          "Schalten Sie die Beschriftung unter dem Code ein, wird der Text in Konturen der mitgelieferten Schrift umgewandelt. Im Layout wird er nicht durch eine Systemschrift ersetzt und „verrutscht“ nicht beim Öffnen auf einem anderen Rechner — genau das passiert sonst mit Textebenen in fremden Dateien.",
          "Die Beschriftung liegt außerhalb der Ruhezone des Symbols und beeinflusst das Lesen nach Standard nicht.",
        ],
      },
    ],
    faq: [
      {
        q: "Welche Auflösung braucht dann das PNG?",
        a: "Für den Druck mindestens 1000 Pixel pro Seite, und prüfen Sie die physische Größe: 300 dpi für 5 Zentimeter sind etwa 590 Pixel.",
      },
      {
        q: "Geht auch CMYK?",
        a: "SVG speichert Farbe in RGB. Für die Druckerei konvertieren Sie im Layout oder beim PDF-Export — besser einmal konvertieren und auf einem Probedruck prüfen.",
      },
      {
        q: "Braucht es einen Beschnitt?",
        a: "Steht der Code nah an der Kante, ja — dann im Layout einen Beschnitt anlegen. Den Code selbst halten Sie aber besser weiter von der Schnittlinie entfernt, damit er nicht angeschnitten wird.",
      },
      {
        q: "Eignet sich SVG für Stickerei oder Gravur?",
        a: "Für Gravur meist ja, solange die Konturen klar sind. Für Stickerei braucht es eine eigene Vorbereitung: feine Module gehen im Stich unter, der Code sollte also größer und die Form einfacher werden.",
      },
    ],
    cta: "SVG-Code herunterladen",
    ctaHref: "/",
  },
  {
    slug: "istoriya-qr-kodov",
    title: "Geschichte des QR-Codes: vom Lagerregal zum Café-Menü",
    description:
      "Wie Denso Wave 1994 den QR-Code erfand: warum Autowerke ihn brauchten, was das Go-Spiel damit zu tun hat und warum sich der Standard so schnell durchsetzte.",
    h1: "Geschichte des QR-Codes: vom Lagerregal zum Café-Menü",
    lede: "Der QR-Code wurde nicht für Werbung erfunden. Er entstand im Werk, um Teile am Band schneller zu erfassen — dreißig Jahre später steht er auf Cafétischen.",
    demo: {
      value: "Quick Response - Denso Wave, 1994",
      label: "Die erste Zeile, die einen Code verdient hätte",
    },
    sections: [
      {
        heading: "Das Problem, mit dem alles begann",
        paragraphs: [
          "Anfang der Neunziger trugen Teile bei Denso, einem Hersteller von Automobilkomponenten, einfache lineare Barcodes. Ein Code enthielt wenig: eine Teilenummer, manchmal eine Charge. Wer im Lager arbeitete, las mehrere Etiketten hintereinander ab, und am Band multipliziert sich jede zusätzliche Sekunde mit Tausenden Vorgängen pro Tag.",
          "Gesucht war ein Code, der mehr Daten fasst und schneller gelesen wird, und zwar aus jedem Winkel: Der Mitarbeiter fährt mit dem Leser über das Teil, statt auf einen geraden Streifen zu zielen. Ein linearer Barcode kann das nicht — er kodiert Daten nur in der Breite, in einer Zeile.",
        ],
      },
      {
        heading: "Vom Go-Brett zum Raster aus Modulen",
        paragraphs: [
          "Geleitet wurde das Team von Masahiro Hara. Nach seiner Erzählung kam die Idee vom Go-Brett: Die Position der Steine in einem Raster lässt sich so dicht kodieren wie schwarze und weiße Felder. So ersetzte eine zweidimensionale Matrix aus Modulen die Reihe von Streifen.",
          "Damit der Code in jeder Lage lesbar ist, kamen drei quadratische Suchmuster in die Ecken — dieselben drei Quadrate, mit denen eine Kamera den Code findet und seine Drehung erkennt. Der Leser orientiert sich daran, deshalb darf der Code quer, kopfüber oder schief liegen: Die drei Marken müssen sichtbar sein.",
          "Der Name Quick Response — „schnelle Antwort“ — beschrieb die Kernanforderung: Der Code sollte deutlich schneller erkannt werden als ein Barcode. Der erste funktionierende Prototyp entstand 1994.",
        ],
      },
      {
        heading: "Ein Standard, den niemand einsperrte",
        paragraphs: [
          "1999 kam der Code in die japanische Norm JIS X 0510, 2000 in die internationale ISO/IEC 18004. Die Spezifikation legt Versionen von 21×21 bis 177×177 Modulen fest, vier Fehlerkorrekturstufen und die Regeln für Text, Ziffern und Bytes.",
          "Die Fehlerkorrektur ist ein eigener Grund für den Erfolg. Redundanz ist eingeplant: Auf Stufe H dürfen bis zu 30 % der Fläche fehlen, und die Nachricht bleibt lesbar. Deshalb zerstören ein Logo in der Mitte, ein abgeriebenes Etikett oder ein Reflex in der Regel den Code nicht.",
          "Denso Wave hielt ein Patent, verlangte aber keine Lizenzgebühren und veröffentlichte die Spezifikation. Diese Offenheit machte QR zum Allgemeingut: Jeder konnte Leser und Generatoren bauen, ohne zu fragen.",
        ],
      },
      {
        heading: "Wie der Code das Werk verließ",
        paragraphs: [
          "Zuerst setzte sich QR in Japan durch: auf Visitenkarten, Tickets und Verpackungen, und Telefone mit Kamera lernten das Lesen früher als anderswo. Im Rest der Welt blieb der Code lange exotisch — man brauchte einen Scanner, später eine eigene App.",
          "Der Wendepunkt kam, als Smartphone-Kameras den Code von selbst lasen: 2017 erschien der Scanner direkt in der Kamera von iOS 11, Android bot dasselbe über Googles Dienste. Dann machte die Pandemie 2020 QR alltäglich: Menüs, Einlass, Bezahlen, Bordkarten.",
          "Der Code selbst hat sich kaum verändert — verändert hat sich alles drumherum. Dynamische Codes mit einem Link, der sich nach dem Druck ändern lässt, kamen dazu, samt Scan-Statistik. Die Matrix ist noch dasselbe Raster, das für ein Lager erfunden wurde.",
        ],
      },
    ],
    faq: [
      {
        q: "Wer hat den QR-Code erfunden, und wann?",
        a: "Das Team von Denso Wave unter Masahiro Hara, 1994. Die Aufgabe war industriell: Teiledaten im Werk schneller und zuverlässiger lesen.",
      },
      {
        q: "Warum heißt er Quick Response?",
        a: "Wörtlich „schnelle Antwort“: Der Code sollte den Barcode ersetzen, der langsamer liest und weniger Daten fasst.",
      },
      {
        q: "Ist der QR-Code ein offener Standard?",
        a: "Ja. Die Spezifikation ist veröffentlicht und in ISO/IEC 18004 festgehalten; Denso Wave erhebt keine Lizenzgebühren.",
      },
      {
        q: "Stimmt es, dass ein teilweise verdeckter Code noch lesbar ist?",
        a: "Ja, dank Fehlerkorrektur. Auf Stufe H dürfen bis zu 30 % der Fläche fehlen, und der Code liest sich noch — daher die Logos in der Mitte.",
      },
    ],
    cta: "Eigenen QR-Code erstellen",
    ctaHref: "/",
  },
  {
    slug: "staticheskie-i-dinamicheskie-qr",
    title: "Statischer und dynamischer QR-Code: Unterschied und Wahl",
    description:
      "Worin sich statische und dynamische QR-Codes unterscheiden: was drinsteckt, ob sich der Link nach dem Druck ändern lässt, woher die Statistik kommt und was Flexibilität kostet.",
    h1: "Statischer und dynamischer QR-Code: Unterschied und Wahl",
    lede: "Im einen liegen die Daten selbst, im anderen eine kurze Adresse. Daraus folgt alles: ob sich der Inhalt nach dem Druck ändern lässt, ob ein Server nötig ist und was passiert, wenn der Dienst schließt.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Eine kurze Adresse: dahinter steckt ein änderbarer Link",
    },
    sections: [
      {
        heading: "Was im Code steckt",
        paragraphs: [
          "Ein statischer Code trägt die Daten selbst: Website-Adresse, Text, Wi-Fi-Zeichenkette, Telefonnummer. Das Telefon liest die Matrix und hat den Wert sofort — ohne Zwischenstation. Man kann ihn auf einen Karton drucken, in ein PDF legen und vergessen: Er funktioniert, solange das Bild lesbar ist.",
          "Ein dynamischer Code trägt eine kurze Adresse wie qr-ix.com/d/abc123. Das Telefon öffnet diese Adresse, der Server sieht nach, was aktuell im Code steht, und schickt die Person weiter — zum neuen Link. Die Matrix ändert sich nicht, die Antwort des Servers schon.",
          "Daraus folgt das Wichtigste: Ein statischer Code lässt sich nicht umprogrammieren. Ist der Link veraltet, wird neu gedruckt. Ein dynamischer lässt sich beliebig oft ändern, solange der Eintrag auf dem Server lebt.",
        ],
      },
      {
        heading: "Was geht und was nicht",
        paragraphs: [
          "Ein dynamischer Code gibt zwei Dinge, die ein statischer nicht hat: Inhalt nach dem Druck ändern und Scan-Statistik. Man sieht, wie oft gescannt wurde, an welchen Tagen, aus welchen Ländern und auf welchen Geräten. Damit lassen sich zwei Standorte oder zwei Auflagen vergleichen, ohne das Layout anzufassen.",
          "Die Flexibilität betrifft aber nur den Link. Muss der Code Daten enthalten statt einer Adresse — Wi-Fi, eine Bitcoin-Zahlungszeichenkette, eine vCard —, ist dynamisch sinnlos: Das Telefon erwartet die Daten im Code, nicht eine Seite damit. Solche Codes bleiben bei jedem Dienst statisch.",
          "Die ehrliche Regel ist also einfach: Dynamisch macht man, was ein Mensch als Link öffnet. Alles andere ist statisch, und das ist keine Einschränkung, sondern eine Eigenschaft des Formats.",
        ],
      },
      {
        heading: "Was Flexibilität kostet",
        paragraphs: [
          "Ein dynamischer Code hängt an einem Server. Solange der Dienst lebt, ändert sich der Link und die Statistik wächst. Schließt der Dienst, führen alle gedruckten Codes der Auflage nirgendwohin — die Matrix bleibt auf dem Karton, die Antwort fehlt. Das ist das Hauptrisiko, gerade bei Verpackungen, die Jahre halten sollen.",
          "Dazu kommt ein Datenschutzpreis: Ein statischer Code geht nie ins Netz, ein dynamischer weiß, dass er gescannt wurde. Ein guter Dienst sammelt wenig — Zählung über Hash aus IP und Tag, keine rohen Adressen, keine Cookies. Der Scan selbst läuft aber über einen Server.",
          "Und der dritte Preis ist offline. Ein statischer Code liest im Flugzeug, im Bergwerk oder im Keller: Die Daten stecken im Bild. Ein dynamischer öffnet ohne Netz zwar die Browserseite, die Weiterleitung passiert aber nicht.",
        ],
      },
      {
        heading: "Wie man wählt",
        paragraphs: [
          "Statisch, wenn der Inhalt sich nicht ändert: Website-Adresse, Gast-WLAN, Kontakt auf der Visitenkarte, Nummer auf der Verpackung, Anleitung. Das ist billiger, robuster und hängt an keinem fremden Server.",
          "Dynamisch, wenn der Inhalt sich ändern kann, Statistik gebraucht wird oder mehrere Codes ein Ziel teilen: Café-Menü, Kampagne im Flyer, Promo auf der Verpackung, Link in einem Beitrag, der später umgeleitet werden soll.",
          "Es gibt auch den Mittelweg: einen statischen Code drucken, der auf die eigene Weiterleitungsseite zeigt. Dann bestimmen Sie die Lebensdauer des Links selbst — solange Ihre Domain lebt.",
        ],
      },
    ],
    faq: [
      {
        q: "Lässt sich ein statischer Code in einen dynamischen umwandeln?",
        a: "Nein. Die Daten stecken schon in der Matrix, der alte Code führt weiterhin ans selbe Ziel. Nur ein neu gedruckter Code kann dynamisch werden.",
      },
      {
        q: "Was passiert mit einem dynamischen Code, wenn der Dienst schließt?",
        a: "Der Code funktioniert nicht mehr: Die Matrix zeigt auf die Domain des Dienstes, ohne Antwort gibt es keine Weiterleitung. Für langlebige Verpackungen einen vertrauenswürdigen Dienst wählen oder die Weiterleitung auf der eigenen Domain halten.",
      },
      {
        q: "Zählen dynamische Codes Scans ohne Cookies?",
        a: "Ja. Der Besuch selbst genügt: Tag, Land und Gerätetyp. Qrix speichert keine rohen IPs und setzt keine Cookies — ein Zähler braucht sie nicht.",
      },
      {
        q: "Warum lassen sich WLAN und Krypto nicht dynamisch machen?",
        a: "Das Telefon erwartet die Daten im Code: eine WIFI:-Zeichenkette mit Passwort oder eine Zahlungs-URI. Ein Link auf eine Seite verbindet kein Netzwerk und füllt keine Wallet-Adresse.",
      },
    ],
    cta: "QR-Code erstellen",
    ctaHref: "/",
  },
  {
    slug: "dlya-chego-eshe-nuzhny-qr-kody",
    title: "Wofür QR-Codes noch gut sind: 20 Anwendungen",
    description:
      "Ein QR-Code ist mehr als ein Link zur Website. Gast-WLAN, Visitenkarte, Menü, Inventar, Museumschilder und ein Dutzend weitere Aufgaben, bei denen er Zeit spart.",
    h1: "Wofür QR-Codes noch gut sind: 20 Anwendungen",
    lede: "Meist führt ein QR-Code zu einer Website. Das Format kann mehr: ins Netzwerk bringen, einen Kontakt speichern, eine Anleitung öffnen, Geräte beschriften oder die Geschichte eines Exponats erzählen.",
    demo: {
      value: "20 Anwendungen: Menü, WLAN, Karte, Ticket, Lager",
      label: "Reiner Text: Ein Code kann auch eine Nachricht tragen",
    },
    sections: [
      {
        heading: "Zuhause und Alltag",
        paragraphs: [
          "Gast-WLAN am Kühlschrank ist der klarste Fall: Niemand buchstabiert das Passwort, der Gast zielt und ist verbunden. Daneben eine vCard-Visitenkarte: Der Kontakt landet mit einem Tipp im Telefon, ohne Zahlen zu tippen.",
          "Hausgeräte: Ein Code an Waschmaschine oder Kaffeemaschine öffnet die Anleitung oder die Seite mit Verbrauchsmaterial. Ein Regal mit Werkzeug, ein Karton mit Lichterketten, eine Schublade mit Unterlagen — ein Aufkleber sagt, was drin ist, ohne dass man öffnet.",
          "Zimmerpflanzen: ein Code pro Topf mit Name, Gießrhythmus und Umtopfdatum. Ein Koffer mit Code am Griff: Geht er verloren, hat der Finder eine Adresse, und die Telefonnummer steht nicht offen da.",
        ],
      },
      {
        heading: "Handel und Unternehmen",
        paragraphs: [
          "Menü, Bezahlung, Bewertungen und Kundenbindung sind die Grundausstattung für Cafés und Salons. Der Code auf dem Tisch ersetzt den Stapel laminierter Karten, der Code an der Kasse öffnet die Bewertungsseite, der Code im Schaufenster führt zur Produktseite mit Größen und Bestand.",
          "Promo auf der Verpackung: Jemand fotografiert den Code auf der Schachtel und landet beim Angebot. Genau hier zählt der Unterschied zwischen statisch und dynamisch — ein statischer Code erfährt nie, dass die Aktion vorbei ist.",
          "Veranstaltungen: Teilnehmerbadge, Programm der Konferenz, Link zum Veranstalter, ein QR auf der Folie statt einer langen Adresse, die niemand abtippt.",
        ],
      },
      {
        heading: "Produktion und Lager",
        paragraphs: [
          "Inventar: Ein Code an Maschine, Regal oder Kiste öffnet die Karte des Objekts — Seriennummer, Verantwortlicher, Reparaturhistorie. Scannen in der Halle, wo ein Laptop keinen Sinn ergibt.",
          "Checklisten und Runden: Ein Code am Schrank oder an der Servicestelle öffnet das Prüfformular, und die Person hakt direkt vor Ort ab. Einfacher als ein Zettel, der verloren geht.",
          "Logistik: Lieferscheinpositionen, Adressen, Containernummern. Im Lager dominieren Barcodes und DataMatrix, aber QR hilft, wo mehr Daten oder lesbarer Text gebraucht werden.",
        ],
      },
      {
        heading: "Stadt, Kultur und Bildung",
        paragraphs: [
          "Museumschilder: Ein Code neben dem Exponat öffnet den Audioguide oder eine Seite zur Geschichte des Objekts, in mehreren Sprachen. Stadtwegweiser, Haltestellen, Denkmäler — dasselbe Prinzip.",
          "Bildung: Links zu Materialien im Lehrbuch oder auf dem Arbeitsblatt, ein QR an der Tafel statt einer langen Adresse, Codes in der Bibliothek statt eines Formulars.",
          "Wo ein Code nichts bringt: in Bewegung, im Dunkeln, auf einem kleinen Aufkleber aus großer Entfernung. Wenn das Eintippen der Adresse einfacher ist als das Zielen mit der Kamera, hilft der Code nicht.",
        ],
      },
    ],
    faq: [
      {
        q: "Kann ein Code mehrere Aufgaben abdecken?",
        a: "Ein Code trägt einen Wert. Gibt es mehrere Aufgaben, führt der Code auf eine Hub-Seite mit Links — das braucht einen Server und meist einen dynamischen Code.",
      },
      {
        q: "Braucht es einen QR-Code im Menü, wenn es eine Bedienung gibt?",
        a: "Das ist eine Frage des Komforts, nicht der Ideologie. Der Code hilft, wenn viel los ist, die Karte sich oft ändert oder man Fotos und Zutaten zeigen will. Ist die Bedienung schneller, bleibt die Bedienung.",
      },
      {
        q: "Funktioniert so ein Code ohne Internet?",
        a: "Ein statischer ja: Die Daten stecken im Bild, zum Lesen braucht es kein Netz. Ein dynamischer öffnet seine Seite nur mit Verbindung.",
      },
      {
        q: "Kann man Betrag oder Passwort im Code speichern?",
        a: "Technisch ja, sinnvoll kaum: Wer den Code sieht, hat den Wert. Passwörter und Beträge gehören nicht in den Code — er verschlüsselt nicht.",
      },
    ],
    cta: "Eigenen Code erstellen",
    ctaHref: "/",
  },
  {
    slug: "tipy-shtrih-kodov",
    group: "barcode",
    title: "Barcode-Typen: EAN, Code 128, ITF und wo sie passen",
    description:
      "Die wichtigen linearen Barcodes und ihre Unterschiede: EAN-13 und UPC für den Handel, Code 128 und Code 39 fürs Lager, ITF-14 für Kartons und einige Spezialformate.",
    h1: "Barcode-Typen: EAN, Code 128, ITF und wo sie passen",
    lede: "Der Barcode ist kein Standard, sondern ein Dutzend. Das Format entscheidet, welche Zeichen möglich sind, wie viel hineinpasst und ob eine gewöhnliche Kasse ihn liest.",
    demo: {
      value: "460123456789",
      kind: "barcode",
      format: "EAN13",
      label: "EAN-13: zwölf Ziffern plus Prüfziffer, die der Encoder berechnet",
    },
    sections: [
      {
        heading: "Warum es so viele Formate gibt",
        paragraphs: [
          "Ein linearer Code speichert Daten in der Breite seiner Striche: je mehr Zeichen, desto länger der Code. Jedes Format hat also sein Alphabet und seine Aufgabe: eine dreizehnstellige Artikelnummer ist etwas anderes als eine Seriennummer mit Buchstaben und Bindestrichen.",
          "Formate unterscheiden sich in drei Punkten: Zeichensatz (nur Ziffern oder ganzes ASCII), Fehlererkennung (Pflichtprüfziffer oder nicht) und Dichte. Je dichter der Code, desto feiner die Striche und desto höher die Anforderungen an den Druck.",
        ],
      },
      {
        heading: "Handelscodes: EAN-13, EAN-8, UPC-A",
        paragraphs: [
          "EAN-13 ist der Handelsstandard fast überall außer in den USA und Kanada, wo UPC-A gilt. Die dreizehn Ziffern teilen sich in eine Länder- oder Registrierungskennung, eine Herstellernummer und eine Artikelnummer; die letzte Ziffer ist eine Prüfziffer aus den ersten zwölf.",
          "EAN-8 gibt es, wo die Verpackung keinen Platz lässt: kleine Schachteln, Sticks, Kosmetik. UPC-A ist dieselbe Idee mit zwölf Ziffern für den US-Markt; moderne Scanner lesen beides, eine US-Kasse erwartet aber UPC.",
          "Wichtig: Der Barcode enthält keinen Preis. Er kodiert nur eine Kennung, den Preis holt die Kasse aus ihrer Datenbank. Einen Preis im Barcode zu ändern geht nicht — und ist auch nicht nötig.",
        ],
      },
      {
        heading: "Lager und Logistik: Code 128, Code 39, ITF-14",
        paragraphs: [
          "Code 128 ist der kompakteste der gängigen Formate: Er kodiert das ganze ASCII inklusive Kleinbuchstaben und Steuerzeichen und ist damit die Wahl für Seriennummern, Adressen und interne Artikelnummern. Pflichtprüfsumme, variable Länge.",
          "Code 39 ist alt und sehr tolerant gegenüber der Druckqualität: nur Großbuchstaben, Ziffern und wenige Zeichen, dafür lesbar auch von einem billigen Drucker und leicht mit dem Auge prüfbar. Man sieht ihn oft auf Inventaretiketten.",
          "ITF-14 ist der Kartoncode: vierzehn Ziffern, breite Striche, gebaut für das Lesen aus der Distanz und in schmutziger Umgebung. An der Kasse taucht er nie auf — er lebt auf Verpackungs- und Lagerebene.",
        ],
      },
      {
        heading: "Spezialformate",
        paragraphs: [
          "Codabar findet sich in Bibliotheken, Blutbanken und älteren Erfassungssystemen: Ziffern und wenige Zeichen, sehr einfache Struktur. Code 93 ist ein dichterer Verwandter von Code 39, anzutreffen in der Industrie.",
          "MSI dient in manchen Branchen der Inventur, nur Ziffern. Pharmacode ist für Apothekenverpackungen gedacht: ein kleiner numerischer Code, gelesen nicht von Kassen, sondern von pharmazeutischen Linien.",
          "Die kurze Regel: Handelsware bekommt EAN-13 oder UPC je nach Land. Interne Verfolgung bekommt Code 128 oder Code 39. Kartons auf der Palette bekommen ITF-14. Alles andere existiert, weil ein bestimmtes System es verlangt.",
        ],
      },
    ],
    faq: [
      {
        q: "Worin unterscheiden sich EAN-13 und UPC-A?",
        a: "EAN-13 hat dreizehn Ziffern und ist der internationale Handelsstandard. UPC-A hat zwölf und gilt in USA und Kanada. Scanner lesen beides, ein Kassensystem kann aber ein bestimmtes Format erwarten.",
      },
      {
        q: "Braucht man GS1, um Barcodes zu drucken?",
        a: "Für den Verkauf im Handel braucht es eine GTIN, die GS1 vergibt. Für interne Verfolgung, Lager oder Inventur können Sie eigene Codes frei drucken — sie sind nur nicht weltweit eindeutig.",
      },
      {
        q: "Warum liest der Scanner meinen Barcode nicht?",
        a: "Meist sind Kontrast, Größe und Ruhezone schuld: Die Ränder müssen weiß bleiben. Außerdem dürfen die Striche nicht ungleichmäßig gestreckt werden — die Proportionen des Formats zählen.",
      },
      {
        q: "Kann man Barcodes zu Hause drucken?",
        a: "Ja, ein Laserdrucker mit 300 dpi reicht für Code 128 und Code 39. EAN-13 braucht mehr Größe und eine Prüfung mit dem Scanner: Handelscodes reagieren empfindlich auf Geometrie.",
      },
    ],
    cta: "Barcode erstellen",
    ctaHref: "/barcode",
  },
  {
    slug: "kak-sozdat-shtrih-kod",
    group: "barcode",
    title: "Barcode erstellen: Schritt für Schritt",
    description:
      "Von der Formatwahl bis zum Test mit dem Scanner: wie man einen Barcode erstellt, welche Größe passt, woher die Daten kommen und warum ein Code nicht auf Anhieb liest.",
    h1: "Barcode erstellen: Schritt für Schritt",
    lede: "Ein Barcode ist in fünf Minuten fertig, wenn drei Dinge geklärt sind: welches Format nötig ist, welche Daten hinein sollen und worauf gedruckt wird.",
    demo: {
      value: "QRIX-2026-001",
      kind: "barcode",
      format: "CODE128",
      label: "Code 128: Buchstaben, Ziffern und Bindestriche für interne Artikelnummern",
    },
    sections: [
      {
        heading: "Schritt 1. Klären, wer den Code liest",
        paragraphs: [
          "Das entscheidet das Format. Geht die Ware in den Handel, braucht es EAN-13 oder UPC-A: Die Kasse liest sie, und ohne GTIN von GS1 wird der Code nicht angenommen. Für interne Verfolgung — Lager, Werkzeug, Ordner — reicht Code 128 oder Code 39.",
          "Lebt der Code auf einem Karton in der Logistik, kommt ITF-14 infrage. Ein Fehler an dieser Stelle ist am teuersten: Etiketten lassen sich nachdrucken, eine Verpackung im falschen Format nicht.",
        ],
      },
      {
        heading: "Schritt 2. Daten sammeln",
        paragraphs: [
          "Für EAN-13 sind das dreizehn Ziffern: Kennung, Herstellernummer, Artikelnummer und Prüfziffer. Für einen internen Code gehen beliebige Ziffern — die Prüfziffer muss aber berechnet werden, sonst lehnt die Kasse den Code ab.",
          "Code 128 nimmt fast alles: Artikelnummer, Seriennummer, Fachadresse. Die einzige Grenze ist die Länge: mehr Zeichen, breiterer Code. Auf einem kleinen Etikett lesen sich zehn Zeichen besser als dreißig.",
        ],
      },
      {
        heading: "Schritt 3. Erzeugen und speichern",
        paragraphs: [
          "In Qrix Format wählen, Wert eingeben, Vorschau prüfen: Unter den Strichen müssen dieselben Zeichen stehen, und die Prüfziffer soll automatisch ergänzt werden. Für den Druck SVG speichern, für den Bildschirm PNG.",
          "SVG ist für die Druckerei besser: Es skaliert ohne Unschärfe, und niemand verlangt nachträglich Vektordaten. Beim PNG genug Pixel nehmen, damit der Code in einem Layout nicht weich wird.",
        ],
      },
      {
        heading: "Schritt 4. Drucken und prüfen",
        paragraphs: [
          "Auf Weiß drucken und die Proportionen nicht verziehen: Ein Barcode darf nicht in der Breite unabhängig von der Höhe skaliert werden — Formate mögen das nicht. Ränder freilassen: Die Ruhezone muss weiß bleiben, sonst findet der Scanner den Anfang nicht.",
          "Mit dem Scanner testen, der wirklich genutzt wird: Telefon, Handscanner, Kasse. Liest der Code nicht auf Anhieb, Höhe der Striche und Kontrast erhöhen, nicht die Druckerauflösung.",
          "Und zuletzt den lesbaren Wert unter den Code drucken. Fällt der Scanner aus, lässt sich die Nummer eintippen — bei einer Inventur rettet das den Tag.",
        ],
      },
    ],
    faq: [
      {
        q: "Welches Format für interne Verfolgung?",
        a: "Code 128, wenn Buchstaben und Ziffern nötig sind, Code 39, wenn Drucktoleranz zählt. Für ein Lager mit langen Nummern ist Code 128 kompakter und liest zuverlässiger.",
      },
      {
        q: "Muss ein Barcode registriert werden?",
        a: "Für den Verkauf im Handel ja: Die GTIN kommt von GS1. Für interne Zwecke braucht es keine Registrierung — der Code muss nur im eigenen System eindeutig sein.",
      },
      {
        q: "Warum liest mein Telefon den Code nicht?",
        a: "Meist sind Reflexionen, zu kleine Größe und fehlende Ränder. Höhe der Striche erhöhen, Glanz vermeiden und einen weißen Rand von mindestens zehnmal dem schmalsten Strich lassen.",
      },
      {
        q: "Kann man auf einem normalen Drucker drucken?",
        a: "Ja, ein Laserdrucker mit 300 dpi schafft Code 128 und Code 39. Tintenstrahl geht auch, wenn das Papier nicht ausblutet: feine Striche gehen zuerst verloren, wenn Tinte einzieht.",
      },
    ],
    cta: "Barcode erstellen",
    ctaHref: "/barcode",
  },
  {
    slug: "qr-kod-vizitka",
    title: "QR-Visitenkarte: vCard ohne typische Fehler",
    description:
      "Wie eine Visitenkarte in den QR-Code kommt: welche Felder nötig sind, warum Kyrillisch kaputtgeht, vCard 2.1 gegen 3.0 und wie man vor der Auflage testet.",
    h1: "QR-Visitenkarte: vCard ohne typische Fehler",
    lede: "In diesem Code steckt kein Link, sondern die Karte selbst: Name, Firma, Telefon. Das Telefon liest sie und bietet an, den Kontakt zu speichern — ohne Tippen und ohne Internet.",
    demo: {
      value: "BEGIN:VCARD\nVERSION:3.0\nFN:Alexey Maletskiy\nORG:Qrix\nTEL:+7 999 000-00-00\nEND:VCARD",
      label: "vCard: ein paar Textzeilen, die das Telefon in einen Kontakt verwandelt",
    },
    sections: [
      {
        heading: "Was vCard ist und warum sie im Code steckt",
        paragraphs: [
          "vCard ist ein Textformat für Visitenkarten, über zwanzig Jahre alt. Es kennt Felder für Name, Firma, Position, Telefone, E-Mail, Adresse und Notiz. Telefone und Mailprogramme verstehen es ohne App.",
          "Der Code speichert diese Zeilen vollständig, deshalb funktioniert die Karte offline und hängt an keiner Website. Man zielt mit der Kamera, sieht die Kontaktkarte und speichert sie mit einem Tipp.",
          "Die Kehrseite: Es sind mehr Daten als in einem Link, also ist der Code dichter. Auf einem kleinen Aufkleber liest er vielleicht nicht — eine vCard sollte größer gedruckt werden als ein gewöhnlicher Code.",
        ],
      },
      {
        heading: "Das minimale Feldset",
        paragraphs: [
          "Ein brauchbares Minimum: Name (FN), Firma (ORG) und ein Kontaktweg — Telefon (TEL) oder E-Mail (EMAIL). Das reicht, damit der Kontakt gespeichert und erkannt wird.",
          "Alles andere ist optional: Position (TITLE), Website (URL), Adresse (ADR), Notiz (NOTE). Mehr Felder, längerer Code — zehn Zeilen über Erfolge gehören aufs Papier.",
          "Das Format verlangt BEGIN:VCARD als erste und END:VCARD als letzte Zeile. Fehlen sie, erkennt das Telefon keine Visitenkarte und zeigt nur Text.",
        ],
      },
      {
        heading: "Warum Kyrillisch kaputtgeht",
        paragraphs: [
          "vCard 2.1 setzt UTF-8 nicht voraus, und manche alten Telefone lesen russische Buchstaben als Müll. vCard 3.0 erwartet UTF-8, moderne Geräte lesen sie korrekt.",
          "Felder enthalten Dienstzeichen: Semikolon trennt Namensteile, Komma trennt Listeneinträge, Backslash maskiert. Ohne Maskierung schneidet das Telefon den Wert ab — aus „Ivanov; Partner“ werden zwei.",
          "Lange Werte also am echten Telefon testen: iPhone und Android. Das ist schneller, als in der Auflage zu erfahren, warum der Scanner nur den halben Firmennamen zeigt.",
        ],
      },
      {
        heading: "Drucken und prüfen",
        paragraphs: [
          "Größe wie bei einem Code mit langem Link: ab drei Zentimetern, bei vielen Feldern größer. Eine Visitenkarte wird selten aus der Ferne gelesen, Kontrast und Druckschärfe zählen mehr.",
          "Auf zwei Telefonen mit verschiedenen Systemen prüfen: eines zeigt eine Kontaktvorschau, das andere öffnet vielleicht Text. Das ist normal — prüfen Sie nur, dass alle Felder da sind.",
          "Und lassen Sie lesbaren Text auf dem Papier: Name, Telefon, E-Mail. Der Code beschleunigt das Speichern, aber wenn die Kamera versagt, muss klar sein, wen man anruft.",
        ],
      },
    ],
    faq: [
      {
        q: "Worin unterscheidet sich vCard von einem Website-Link?",
        a: "Ein Link öffnet eine Seite und braucht Internet. Eine vCard behält den Kontakt im Code und funktioniert offline — dafür ist der Code dichter.",
      },
      {
        q: "Kann man ein Foto in die vCard legen?",
        a: "Technisch ja, aber der Code wächst stark und liest sich vom Papier nicht mehr. Für ein Foto besser auf Profil oder Kontaktseite verlinken.",
      },
      {
        q: "Wie viele Felder passen hinein?",
        a: "Je mehr Felder, desto dichter der Code und desto größer muss er gedruckt werden. Praktische Grenze: Name, Firma, Position, zwei Telefone, E-Mail und Website.",
      },
      {
        q: "Warum bietet mein Telefon das Speichern nicht an?",
        a: "Wahrscheinlich ist die Struktur kaputt: BEGIN:VCARD oder END:VCARD fehlt, Semikolons sind nicht maskiert, oder ein altes Format mit unbekannter Kodierung wurde verwendet.",
      },
    ],
    cta: "vCard-QR erstellen",
    ctaHref: "/?type=contact",
  },
  {
    slug: "razmer-i-pechat-qr",
    title: "QR-Code-Größe zum Drucken: wie viele Zentimeter",
    description:
      "Wie man die Größe eines QR-Codes wählt: Distanzregel, warum das Modul mehr zählt als Zentimeter, welche Ränder nötig sind und warum ein langer Link schlechter liest.",
    h1: "QR-Code-Größe zum Drucken: wie viele Zentimeter",
    lede: "Ein Code versagt, wenn seine Module zu klein sind — und Zentimeter allein sagen nichts. Dichte, Distanz und Ränder entscheiden.",
    demo: {
      value: "https://qr-ix.com/d/print",
      label: "Kurzer Link: weniger Module, also größerer Punkt bei gleicher Größe",
    },
    sections: [
      {
        heading: "Die Distanzregel",
        paragraphs: [
          "Arbeitsregel: ein Zentimeter Codeseite auf zehn Zentimeter Leseabstand. Ein 3-cm-Code lässt sich aus 30 cm lesen, ein 10-cm-Code aus einem Meter, ein 30-cm-Plakat aus drei Metern.",
          "Für Visitenkarte oder Produktaufkleber liegt die Untergrenze bei 2 cm, komfortabel sind 3 cm. Unter zwei Zentimetern liest ein Telefon vielleicht noch, aber nur bei gutem Licht und ohne Reflex — auf mattem Papier ist das Lotterie.",
        ],
      },
      {
        heading: "Das Modul zählt mehr als Zentimeter",
        paragraphs: [
          "Ein QR besteht aus Modulen, den kleinen Quadraten. Ein kurzer Link hat weniger, ein langer mehr. Passt eine lange Adresse in dieselben 2 cm, schrumpft jedes Modul, und der Code liest nicht mehr, obwohl die Druckgröße gleich blieb.",
          "Praktischer Anhaltspunkt: Die Modulseite sollte im Druck mindestens 0,3–0,4 mm betragen. Die Rechnung ist einfach: Codegröße durch Modulanzahl einer Seite teilen — Version 3 hat 29, Version 10 hat 57.",
          "Die Folgerung: Wer einen kleinen Code will, kürzt den Link. Eine kurze Adresse senkt die Dichte und lässt Spielraum für ungenauen Druck.",
        ],
      },
      {
        heading: "Ränder, Kontrast und Material",
        paragraphs: [
          "Der Code braucht eine helle Ruhezone von mindestens vier Modulen: Daran findet der Scanner die Kanten. Ein Code direkt an einer dunklen Kante oder knapp beschnitten liest schlechter, auch wenn alles andere perfekt ist.",
          "Der Kontrast muss hoch sein: dunkle Module auf hellem Grund. Ein invertierter Code — hell auf dunkel — wird nicht von jedem Scanner gelesen, und glänzende Laminierung erzeugt Reflexe, die das Lesen zerstören.",
          "Auf Klarsichtfolie und Metall den Code auf einen weißen Träger drucken: Der Scanner braucht einen Hintergrund, sonst sieht er den Kontrast des Gegenstands dahinter.",
        ],
      },
      {
        heading: "Prüfen vor der Auflage",
        paragraphs: [
          "Nicht am Bildschirm testen: einen Probedruck auf demselben Papier und mit demselben Verfahren machen. Ein Bildschirm ist heller und schärfer als jeder Druck, was dort gelesen wird, kann auf Papier schon scheitern.",
          "Aus der echten Distanz und auf mehreren Telefonen prüfen: Ein Leser schafft es besser, ein anderer schlechter. Liest der Code nicht auf Anhieb, die Größe erhöhen, nicht die Dateiauflösung.",
        ],
      },
    ],
    faq: [
      {
        q: "Welche Mindestgröße hat ein QR-Code?",
        a: "Etwa 2 cm Kantenlänge für einen kurzen Link aus 20–30 cm. Bei einer langen Adresse steigt das Minimum: Module dürfen nicht unter 0,3 mm fallen.",
      },
      {
        q: "Warum liest ein Code mit langem Link schlechter?",
        a: "Ein langer Link braucht mehr Module. Bei gleicher physischer Größe wird jedes Modul kleiner, und die Kamera unterscheidet benachbarte Quadrate schlechter.",
      },
      {
        q: "Kann man einen QR-Code auf farbigem Grund drucken?",
        a: "Ja, wenn der Kontrast zu den Modulen hoch ist: dunkler Code auf hellem Grund. Viele Scanner lehnen Inversion und schwachen Kontrast ab.",
      },
      {
        q: "Braucht der Code Ränder?",
        a: "Ja, mindestens vier Module helle Ruhezone. Ohne sie findet der Scanner die Kante nicht, besonders neben Text oder am Rand eines Aufklebers.",
      },
    ],
    cta: "Code in der richtigen Größe erstellen",
    ctaHref: "/",
  },
  {
    slug: "ean-13-iznutri",
    group: "barcode",
    title: "EAN-13 von innen: was die Ziffern bedeuten und die Prüfziffer",
    description:
      "Ein Handels-Barcode zerlegt: Länderpräfix, Herstellernummer, Artikelnummer und Prüfziffer, mit einer durchgerechneten Berechnung.",
    h1: "EAN-13 von innen: was die Ziffern bedeuten und die Prüfziffer",
    lede: "Die dreizehn Ziffern unter den Strichen sind kein Zufall. Sie tragen Registrierungsland, Hersteller, Artikel und eine Prüfung, die Tippfehler fängt.",
    demo: {
      value: "4601234567893",
      kind: "barcode",
      format: "EAN13",
      label: "Dreizehn Ziffern: die letzte ist eine Prüfziffer aus den ersten zwölf",
    },
    sections: [
      {
        heading: "Woraus die Nummer besteht",
        paragraphs: [
          "EAN-13 ist eine GTIN aus dreizehn Ziffern. Die ersten zwei oder drei kennzeichnen Land oder Region der Registrierung, dann folgt die von GS1 vergebene Unternehmensnummer, danach die Artikelnummer im Unternehmen, und die letzte Ziffer ist die Prüfziffer.",
          "Das Präfix sagt nicht, wo das Produkt hergestellt wurde: Es zeigt, wo die Nummer registriert ist. Schokolade aus einem Land kann das Präfix eines anderen tragen, wenn die Marke den Code dort registriert hat.",
          "Die Artikelnummer ist im Unternehmen eindeutig. Eine GTIN steht für ein Produkt mit einem Gewicht und einer Packung: Ändert sich Volumen oder Sorte, braucht es einen neuen Code.",
        ],
      },
      {
        heading: "Wie die Prüfziffer berechnet wird",
        paragraphs: [
          "Man nimmt die ersten zwölf Ziffern und nummeriert sie von links. Ziffern auf ungeraden Positionen mal 1, auf geraden mal 3. Alles addieren, die Zehner streichen und den Rest auf zehn auffüllen.",
          "Beispiel: 4 6 0 1 2 3 4 5 6 7 8 9. Gewichtete Summe: 4 + 18 + 0 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 117. Die letzte Ziffer ist 7, also ist die Prüfziffer 3 — Ergebnis 4601234567893.",
          "Die Prüfung fängt genau Tippfehler: Eine vertauschte Ziffer ändert die Summe, und der Code passt nicht mehr. Kasse oder Scanner lehnen einen solchen Barcode ab.",
        ],
      },
      {
        heading: "Warum die Kasse meckert",
        paragraphs: [
          "Drei häufige Gründe: falsche Prüfziffer, fehlende Nummer in der Datenbank des Ladens oder ein Code, der schon von einem anderen Produkt belegt ist. Das erste sieht man sofort — der Scanner meldet einen Formatfehler.",
          "Das zweite ist organisatorisch: Der Code stimmt, aber das Produkt fehlt im Katalog. Das dritte passiert bei manueller Erzeugung, wenn ein Hersteller Nummern erfindet und Doppel bekommt.",
          "Deshalb nimmt der Handel eine GTIN von GS1: Dann ist die Nummer weltweit eindeutig und muss nicht mit jedem Laden einzeln abgestimmt werden.",
        ],
      },
      {
        heading: "Eigener Code ohne GS1",
        paragraphs: [
          "Interne Verfolgung braucht keine Registrierung. Die Präfixe 02 und 20–29 sind für interne Zwecke reserviert: Solche Codes gehen nicht in den Handel, funktionieren aber im Lager und bei der Inventur einwandfrei.",
          "Bleibt das Produkt im Unternehmen, sind beliebige Nummern möglich — nur die Prüfziffer muss stimmen und die Codes dürfen sich nicht wiederholen. Qrix berechnet die Prüfziffer automatisch.",
        ],
      },
    ],
    faq: [
      {
        q: "Woher bekommt man eine GTIN?",
        a: "Von GS1: Die Organisation vergibt das Präfix und führt das Register. In Russland GS1 Russia, anderswo die lokale GS1-Vertretung.",
      },
      {
        q: "Kann man die Prüfziffer von Hand rechnen?",
        a: "Ja, mit den Gewichten 1 und 3: Summe der Ziffern auf ungeraden Positionen plus dreimal die auf geraden, dann auf zehn auffüllen. Qrix macht das automatisch.",
      },
      {
        q: "Was, wenn die Prüfziffer nicht passt?",
        a: "Der Scanner meldet einen Formatfehler, die Kasse nimmt das Produkt nicht an. Der Code muss neu gedruckt werden: Die Prüfung steckt im Format.",
      },
      {
        q: "Ist EAN-13 im Handel Pflicht?",
        a: "Für den Verkauf im Handel und für die Kennzeichnung ja — es wird eine GTIN verwendet. Für interne Zwecke können Sie eigene Codes in den reservierten Bereichen drucken.",
      },
    ],
    cta: "Barcode erstellen",
    ctaHref: "/barcode",
  },
  {
    slug: "datamatrix-i-markirovka",
    group: "barcode",
    title: "DataMatrix und Kennzeichnung: der Unterschied zum QR",
    description:
      "Was DataMatrix ist, warum die Rückverfolgbarkeit ihn nutzt, worin er sich vom QR-Code unterscheidet und warum manchmal zwei Codes auf einer Packung stehen.",
    h1: "DataMatrix und Kennzeichnung: der Unterschied zum QR",
    lede: "Auf einer Medikamentenschachtel oder Zigarettenpackung steht oft kein QR, sondern ein kleines Quadrat aus Punkten. Das ist DataMatrix, das Format für die Kennzeichnung.",
    demo: {
      value: "0104601234567893215QRIX",
      kind: "qr",
      label: "Dieselbe Kennzeichnungszeichenkette, aber als QR, damit ein Telefon sie liest",
    },
    sections: [
      {
        heading: "Was DataMatrix ist",
        paragraphs: [
          "DataMatrix ist ein zweidimensionaler Code wie QR, aber mit anderer Geometrie: Er hat durchgehende Winkelkanten, an denen der Scanner die Orientierung findet, und die Daten liegen in einem dichten Punktraster.",
          "Bei gleicher Datenmenge ist DataMatrix kompakter als QR, deshalb wird er für kleine Verpackungen gewählt: Ampullen, Zigarettenpackungen, Schmucketiketten. Auf einem Zentimeter Quadrat passt eine Seriennummer.",
        ],
      },
      {
        heading: "Warum die Kennzeichnung ihn nutzt",
        paragraphs: [
          "Die Kennzeichnung verfolgt ein Produkt vom Werk bis zur Kasse. Der Code trägt nicht nur die Artikelnummer, sondern die Seriennummer der konkreten Packung, deshalb unterscheiden sich zwei gleiche Packungen.",
          "Das dient gegen Fälschungen und für die Buchhaltung: An der Kasse wird der Code entwertet, und dieselbe Packung lässt sich nicht zweimal verkaufen. Darum DataMatrix mit eindeutiger Seriennummer.",
        ],
      },
      {
        heading: "Worin er sich vom QR unterscheidet",
        paragraphs: [
          "QR lesen alle Telefone, DataMatrix nicht. Die iPhone-Kamera erkennt ihn nicht immer, Kennzeichnungsscanner lesen dagegen beide Formate.",
          "QR kodiert meist einen Link oder Text, DataMatrix in der Kennzeichnung eine strenge Struktur: Artikelkennung, Seriennummer, Prüfcode. Das ist kein freier Text, sondern Felder fester Länge.",
          "Ein weiterer Unterschied sind Größe und Dichte: DataMatrix lässt sich sehr klein drucken, QR mit denselben Daten bräuchte mehr Platz.",
        ],
      },
      {
        heading: "Warum zwei Codes auf einer Packung",
        paragraphs: [
          "Oft stehen ein DataMatrix der Kennzeichnung und ein QR zur Markenseite nebeneinander. Der erste ist für Staat und Kasse, der zweite für den Kunden, der mehr wissen will.",
          "Das sind verschiedene Aufgaben und lassen sich nicht in einem Code vereinen: Die Kennzeichnung verlangt eine unveränderliche Seriennummer, ein Website-Link darf sich ändern. Also drucken Hersteller beides.",
        ],
      },
    ],
    faq: [
      {
        q: "Ist DataMatrix dasselbe wie QR?",
        a: "Nein. Es ist ein anderes zweidimensionales Format mit anderer Geometrie und Datenstruktur. Scanner lesen meist beide, Telefone nur QR.",
      },
      {
        q: "Kann ich DataMatrix für die eigene Verfolgung nutzen?",
        a: "Ja, aber es braucht einen Scanner, der ihn liest: Eine gewöhnliche Telefonkamera schafft es nicht immer. Für interne Aufgaben ist QR oder Code 128 einfacher.",
      },
      {
        q: "Was ist ein Kennzeichnungscode?",
        a: "Eine Zeichenkette mit Artikelkennung, Seriennummer und Prüfcode. Sie wird auf die Packung gedruckt und beim Verkauf entwertet, damit das Produkt nicht zweimal verkauft wird.",
      },
      {
        q: "Warum QR und DataMatrix auf einer Packung?",
        a: "Zwei Aufgaben: DataMatrix dient der Rückverfolgbarkeit und der Kasse, QR dem Kunden, der Markenseite oder Beipackzettel lesen will.",
      },
    ],
    cta: "QR-Code erstellen",
    ctaHref: "/",
  },
  {
    slug: "chto-skaner-uznaet",
    title: "Was ein Scan über die Person hinter dem QR verrät",
    description:
      "Was beim Scannen eines statischen oder dynamischen Codes sichtbar ist: welche Daten anfallen, wozu ein IP-Hash dient, ob Cookies gesetzt werden und ob man Menschen erkennt.",
    h1: "Was ein Scan über die Person hinter dem QR verrät",
    lede: "Ein Scan ist eine Anfrage, keine Überwachung. Ein dynamischer Code weiß aber mehr als ein statischer, und es zählt, was genau in der Statistik landet.",
    demo: {
      value: "https://qr-ix.com/d/example",
      label: "Ein dynamischer Code: Der Server sieht einen Besuch, keine Person",
    },
    sections: [
      {
        heading: "Ein statischer Code überträgt nichts",
        paragraphs: [
          "Bis die Person den Link öffnet, passiert nichts: Ein QR ist ein Bild, kein Leuchtfeuer. Das Telefon wertet es lokal aus, und vor dem Öffnen der Adresse erfährt niemand etwas.",
          "Auch nach dem Besuch sieht der Server eine gewöhnliche Anfrage: Seitenadresse, Browsertyp, ungefähre Region per IP. Das ist wie eine manuell getippte Adresse — der QR fügt nichts hinzu.",
        ],
      },
      {
        heading: "Ein dynamischer Code weiß vom Besuch",
        paragraphs: [
          "Ein dynamischer Code zeigt auf die Domain des Dienstes, und die Weiterleitung läuft über einen Server. Der Dienst kennt also Zeit, Land aus einem Header und Gerätetyp. Alles fließt in Statistik: wie viele Scans, woher, per Telefon oder Rechner.",
          "Für eindeutige Scans braucht es eine Kennung. Zwei Wege: ein Cookie setzen — oder IP und Tag hashen. Qrix nimmt den zweiten: keine Cookies, und der Hash ändert sich täglich, sodass der gestrige Besuch nicht mit dem heutigen verknüpft werden kann.",
        ],
      },
      {
        heading: "Was sich nicht erfahren lässt",
        paragraphs: [
          "Der Code kennt keinen Namen, keine Telefonnummer, keinen genauen Ort. Er bekommt keinen Zugriff auf Kontakte und liest das Telefon nicht — dafür braucht es Berechtigungen, die beim Scannen niemand erteilt.",
          "Das Land kommt aus der IP und kann falsch sein: Ein VPN zeigt ein anderes Land, ein Mobilfunknetz die Stadt seines Knotens. „Woher gescannt“ ist ein Hinweis, kein Fakt.",
          "Und das Wichtigste: Der Code selbst ist kein Tracker. Verfolgung entsteht erst, wenn ein Dienst bewusst mehr sammelt als nötig.",
        ],
      },
      {
        heading: "Wie man einen Dienst wählt",
        paragraphs: [
          "Fragen Sie, was gespeichert wird: rohe IPs oder Hash, Cookies ja oder nein, Weitergabe an Partner, Speicherdauer. Ein guter Dienst beantwortet das in der Dokumentation, nicht nach einer Mail an den Support.",
          "Ist die Statistik unnötig, ist ein statischer Code immer privater: Er verlässt das Bild nicht. Wird sie gebraucht, bleibt das Minimum — Tag, Land, Gerät.",
        ],
      },
    ],
    faq: [
      {
        q: "Kann ein QR-Code eine Person verfolgen?",
        a: "Der Code enthält nichts über die Person. Ein dynamischer Code zeigt einen anonymen Besuch, aber keine Identität, keine Nummer und keinen genauen Ort.",
      },
      {
        q: "Speichert Qrix IP-Adressen?",
        a: "Nein. Eindeutige Scans werden mit einem Hash aus Adresse, Salt und Tag gezählt — die IP selbst wird nicht gespeichert und ist nicht rekonstruierbar.",
      },
      {
        q: "Wozu Cookies beim Scannen?",
        a: "Meist um mehrere Besuche einer Person zu verbinden. Qrix setzt keine: Für einen Scan-Zähler genügt ein Tages-Hash.",
      },
      {
        q: "Was sieht der Besitzer des Codes?",
        a: "Scan-Zahlen pro Tag, Länder und Gerätetypen. Keine personenbezogenen Daten: Eine bestimmte Person lässt sich daraus nicht herausfiltern.",
      },
    ],
    cta: "Code erstellen",
    ctaHref: "/",
  },
];

export const de: LandingBundle = { chrome, pages };
