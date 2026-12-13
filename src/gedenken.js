// Auferstandene und Gedenktage. Stand der Recherche: 2026-11-16.
// beleg: "belegt" (Quelle geöffnet/zitiert) | "bekannt" (Standardwissen) – Geschätztes kommt hier nicht hinein.

export const auferstandene = [
  {
    id: "schallplatten-knistern", name: "Schallplatte", post: "schallplatten-knistern", gestorben: 2006, auferstanden: 2007,
    text: "Die CD hatte sie fast vom Markt gefegt. Dann kamen die Jungen und wollten wieder etwas in der Hand halten. In Deutschland hat sich der Vinyl-Umsatz seit 2015 vervierfacht.",
    zustand: "kräftig", quelle: { titel: "bonedo – Vinyl, Kassetten, CDs wieder auf dem Vormarsch", url: "https://www.bonedo.de/artikel/vinyl-kassetten-cds-wieder-auf-dem-vormarsch-ueber-die-sehnsucht-musik-selbst-zu-entdecken/" },
  },
  {
    id: "sofortbild", name: "Sofortbild", gestorben: 2008, auferstanden: 2010,
    text: "Anfang 2008 stellte Polaroid die Filme ein. Ein Wiener Fotograf, Florian Kaps, kaufte mit Mitstreitern die letzte Fabrik in Enschede – und im März 2010 gab es wieder Sofortbildfilm.",
    zustand: "kräftig", quelle: { titel: "Der Standard – The Impossible Project gelingt Polaroid-Revival", url: "https://www.derstandard.at/story/1269045707243/the-impossible-project-gelingt-polaroid-revival" },
  },
  {
    id: "milch-glasflasche", name: "Milchflasche aus Glas", post: "milch-glasflasche", gestorben: 2000, auferstanden: 2020,
    text: "Nach rund zwanzig Jahren Karton steht sie seit 2020 wieder im Kühlregal – als Mehrwegflasche.",
    zustand: "kräftig", quelle: { titel: "Ja! Natürlich – Presseinfo Mehrweg-Glasflasche 2020", url: "https://www.janatuerlich.at/wp-content/uploads/2025/03/Ja-Naturlich_PI-Mehrwegflasche_17-02-2020.pdf" },
  },
  {
    id: "kassette", name: "Musikkassette", gestorben: 2010, auferstanden: 2016,
    text: "In den USA stiegen die Verkäufe 2016 um 74 Prozent. Ein großes Comeback ist es nicht – eher ein Scheintoter, der ab und zu den Finger hebt.",
    zustand: "schwach", quelle: { titel: "bonedo – Absatzzahlen steigen: Die Musikkassette boomt wieder", url: "https://www.bonedo.de/artikel/absatzzahlen-steigen-die-musikkassette-boomt-wieder/" },
  },
  {
    id: "tante-emma", name: "Greißler im Container", post: "tante-emma", gestorben: 1990, auferstanden: 2020,
    text: "Der Greißler kam als Selbstbedienungs-Kastl zurück: ein Container mit regionalen Produkten, ohne Personal. Die Kette KastlGreissler ging später pleite – die Standorte blieben offen.",
    zustand: "schwach", quelle: { titel: "Trending Topics – KastlGreissler ist pleite, Standorte bleiben offen", url: "https://www.trendingtopics.eu/nicht-wirtschaftlich-kastlgreissler-ist-pleite-standorte-bleiben-offen/" },
  },
  {
    id: "grenzbalken", name: "Grenzkontrolle", post: "grenzbalken", gestorben: 1998, auferstanden: 2015,
    text: "Seit 16. September 2015 wird an Österreichs Grenzen wieder kontrolliert – zuerst für zehn Tage verordnet, seither immer wieder verlängert.",
    zustand: "kräftig", quelle: { titel: "RIS – BGBl. II Nr. 260/2015, Wiedereinführung von Grenzkontrollen", url: "https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2015_II_260/BGBLA_2015_II_260.html" },
  },
];

// Gedenktage mit genauem Datum. art: "tod" | "geburt" | "siechtum" | "auferstehung"
export const gedenktage = [
  { tag: 1, monat: 10, jahr: 1869, art: "geburt", id: "postkarte", text: "Österreich-Ungarn bringt die Correspondenz-Karte heraus – die erste Postkarte der Welt.", beleg: "bekannt" },
  { tag: 1, monat: 1, jahr: 1969, art: "siechtum", id: "schwarzweissfernsehen", text: "Der ORF sendet erstmals in Farbe. Für das Schwarzweiß-Fernsehen beginnt das Siechtum.", beleg: "belegt", quelle: "https://en.wikipedia.org/wiki/Timeline_of_the_introduction_of_color_television_in_countries" },
  { tag: 14, monat: 12, jahr: 1972, art: "tod", id: "telefonistin", text: "Karlstein an der Thaya kommt als letzter Ort zum Selbstwählverkehr. Die Telefonistin hat ausgestöpselt.", beleg: "belegt", quelle: "https://www.ganz-wien.at/freizeit/digitale-welt/vom-telefon-zur-telekommunikation.html" },
  { tag: 15, monat: 1, jahr: 1975, art: "tod", id: "schwarzweissfernsehen", text: "Der ORF sendet durchgehend in Farbe. Das Schwarzweiß-Fernsehen ist gestorben.", beleg: "belegt", quelle: "https://en.wikipedia.org/wiki/Timeline_of_the_introduction_of_color_television_in_countries" },
  { tag: 31, monat: 10, jahr: 1979, art: "tod", id: "busschaffner", text: "Der letzte Beiwagen-Schaffner der Wiener Straßenbahn hat Dienstschluss.", beleg: "belegt", quelle: "https://www.vienna.at/geschichte-der-oeffis-strassenbahn-in-wien-von-pferdetramway-bis-ulf/4123690" },
  { tag: 21, monat: 1, jahr: 1980, art: "geburt", id: "teletext", text: "Der ORF startet den Teletext. Er wird oft totgesagt – und lebt bis heute.", beleg: "belegt", quelle: "https://orf.at/stories/3150915/" },
  { tag: 1, monat: 4, jahr: 1998, art: "tod", id: "grenzsoldat", text: "An den Landgrenzen zu Deutschland und Italien fallen die Kontrollen. Der Grenzbeamte geht.", beleg: "belegt", quelle: "https://www.salzburg24.at/news/salzburg/flachgau/chronologie-oesterreich-und-schengen-60212581" },
  { tag: 31, monat: 12, jahr: 2005, art: "tod", id: "telegramm", text: "Das letzte Telegramm in Österreich. Ab morgen gibt es keines mehr.", beleg: "belegt", quelle: "https://futurezone.at/digital-life/deutsche-post-aus-fuer-telegramm-1257-euro-fuer-160-zeichen/402275474" },
  { tag: 8, monat: 2, jahr: 2008, art: "tod", id: "sofortbild", text: "Polaroid kündigt das Ende der Sofortbildfilme an.", beleg: "belegt", quelle: "https://cafebabel.com/en/article/the-impossible-project-to-get-polaroids-back-by-2010-5ae00565f723b35a145de403" },
  { tag: 22, monat: 3, jahr: 2010, art: "auferstehung", id: "sofortbild", text: "The Impossible Project meldet: Es gibt wieder Sofortbildfilm für alte Polaroid-Kameras.", beleg: "belegt", quelle: "https://cutoutandkeep.net/snippets/issue28/the-impossible-project" },
  { tag: 16, monat: 9, jahr: 2015, art: "auferstehung", id: "grenzbalken", text: "Österreich führt wieder Grenzkontrollen ein – der Schlagbaum steht wieder auf.", beleg: "belegt", quelle: "https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2015_II_260/BGBLA_2015_II_260.html" },
  { tag: 1, monat: 12, jahr: 2024, art: "tod", id: "auskunft-108", text: "Die Telekom stellt in Deutschland die Telefonauskunft ein.", beleg: "belegt", quelle: "https://www.telekom.com/de/newsroom/aktuelles/news/2024/05/das-ende-einer-aera-telekom-stellt-auskunftsdienst-ein" },
  // ── ergänzt 2026-11-16 ──
  { tag: 1, monat: 7, jahr: 1979, art: "geburt", id: "walkman", name: "Kassetten-Walkman", text: "Sony bringt in Japan den ersten Walkman auf den Markt. Musik wird tragbar.", beleg: "belegt", quelle: "https://dewiki.de/Lexikon/Walkman" },
  { tag: 3, monat: 12, jahr: 1992, art: "siechtum", id: "postkarte", text: "Die erste SMS der Welt wird verschickt: Merry Christmas. Für Postkarte und Telegramm beginnt das lange Ende.", beleg: "belegt", quelle: "https://www.salzburg24.at/news/welt/sms-wird-30-jahre-alt-130402516" },
  { tag: 23, monat: 10, jahr: 2001, art: "siechtum", id: "walkman", name: "Kassetten-Walkman", text: "Apple stellt den iPod vor. Der Walkman hat ab heute einen Nachfolger.", beleg: "belegt", quelle: "https://gizmodo.com/5671670/sony-kills-the-cassette-walkman-on-the-ipods-birthday" },
  { tag: 1, monat: 1, jahr: 2002, art: "siechtum", id: "schilling", name: "Schilling", text: "Der Euro kommt als Bargeld. Zwei Monate lang zahlt man noch mit beidem.", beleg: "belegt", quelle: "https://www.jusline.at/gesetz/eurog/gesamt" },
  { tag: 28, monat: 2, jahr: 2002, art: "tod", id: "schilling", name: "Schilling", text: "Mit Ablauf des Tages ist der Schilling kein gesetzliches Zahlungsmittel mehr.", beleg: "belegt", quelle: "https://www.jusline.at/gesetz/eurog/gesamt" },
  { tag: 1, monat: 9, jahr: 2009, art: "siechtum", id: "gluehbirne", name: "Glühbirne", text: "Die EU verbietet als ersten Schritt die 100-Watt-Glühbirne und alle matten Birnen.", beleg: "belegt", quelle: "https://www.test.de/presse/pressemitteilungen/Gluehlampenverbot-Umwelt-und-gesundheitsschonende-Alternativen-stehen-zur-Verfuegung-1803605-0/" },
  { tag: 1, monat: 9, jahr: 2012, art: "tod", id: "gluehbirne", name: "Glühbirne", text: "Letzte Stufe des EU-Verbots: Auch die kleinen Glühbirnen dürfen nicht mehr verkauft werden.", beleg: "belegt", quelle: "https://www.energie-experten.org/news/schwerer-abschied-von-der-gluehbirne" },
  { tag: 22, monat: 10, jahr: 2010, art: "tod", id: "walkman", name: "Kassetten-Walkman", text: "Sony gibt das Ende des Kassetten-Walkmans in Japan bekannt – nach mehr als 200 Millionen Geräten.", beleg: "belegt", quelle: "https://6abc.com/archive/7744053/" },
  { tag: 30, monat: 12, jahr: 2010, art: "tod", id: "diaabende", text: "Das letzte Labor der Welt nimmt die letzten Kodachrome-Filme an. Der Diafilm der Diaabende ist Geschichte.", beleg: "belegt", quelle: "https://en.wikipedia.org/wiki/Dwayne%27s_Photo" },
  { tag: 7, monat: 6, jahr: 2011, art: "tod", id: "antennenfernsehen", name: "Analoges Antennenfernsehen", text: "In Österreich wird das analoge Antennenfernsehen endgültig abgeschaltet.", beleg: "bekannt", quelle: "https://ipfs.ssi.eecc.de/ipns/en.wikipedia-on-ipfs.org/wiki/Television_in_Austria" },
  { tag: 13, monat: 3, jahr: 2012, art: "tod", id: "lexikon", name: "Gedrucktes Lexikon", text: "Die Encyclopaedia Britannica stellt nach 244 Jahren die gedruckte Ausgabe ein.", beleg: "belegt", quelle: "https://www.npr.org/tags/148574945/encyclopaedia-britannica" },
  // ── ergänzt 2026-11-22 (KW 47) ──
  { tag: 23, monat: 11, jahr: 1889, art: "geburt", id: "jukebox", text: "Im Palais Royal Saloon in San Francisco spielt erstmals ein Phonograph gegen Münzeinwurf. Die Jukebox ist geboren.", beleg: "belegt", quelle: "https://historyoftech.mcclurken.org/jukebox/the-first-jukebox/" },
  { tag: 24, monat: 11, jahr: 2005, art: "tod", id: "sperrstunde-pub", name: "Sperrstunde im Pub", text: "In England und Wales tritt der Licensing Act in Kraft. Die alte Sperrstunde für Pubs ist aufgehoben.", beleg: "belegt", quelle: "https://de-academic.com/dic.nsf/dewiki/7728" },
  { tag: 25, monat: 11, jahr: 1973, art: "siechtum", id: "sonntagsausfahrt", name: "Sonntagsausfahrt", text: "Ölkrise: In Deutschland gilt der erste bundesweite autofreie Sonntag. Die Straßen sind wie leergefegt.", beleg: "belegt", quelle: "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/172918/vor-40-jahren-erster-autofreier-sonntag-in-deutschland/" },
  { tag: 26, monat: 11, jahr: 2003, art: "tod", id: "concorde", name: "Concorde", text: "Die Concorde G-BOAF fliegt von London-Heathrow nach Filton bei Bristol – der letzte Flug der Flotte. Der Überschall-Passagierflug ist Geschichte.", beleg: "belegt", quelle: "https://www.thisdayinaviation.com/26-november-2003/" },
  { tag: 27, monat: 11, jahr: 2015, art: "tod", id: "strassenbahn-markkleeberg", name: "Straßenbahn nach Markkleeberg-West", text: "Nach 113 Jahren fährt um 23:45 Uhr die letzte Leipziger Straßenbahn nach Markkleeberg-West.", beleg: "belegt", quelle: "https://www.l-iz.de/politik/brennpunkt/2015/11/heute-faehrt-die-strassenbahn-nach-113-jahren-zum-letzten-mal-nach-markkleeberg-west-117364" },
  { tag: 28, monat: 11, jahr: 2018, art: "tod", id: "cebit", name: "CeBIT", text: "Die CeBIT, einst die größte Computermesse der Welt, wird mit sofortiger Wirkung eingestellt.", beleg: "belegt", quelle: "https://www.computerbase.de/2018-11/computermesse-cebit-eingestellt/" },
  { tag: 29, monat: 11, jahr: 1985, art: "auferstehung", id: "bregenzerwaldbahn", name: "Bregenzerwaldbahn", text: "Fünf Jahre nach dem letzten durchgehenden Zug wird in Bezau der Verein Bregenzerwaldbahn-Museumsbahn gegründet. Das Wälderbähnle soll wieder fahren.", beleg: "belegt", quelle: "https://de.wikipedia.org/wiki/Bregenzerwaldbahn" },
  { tag: 30, monat: 11, jahr: 2015, art: "siechtum", id: "zielpunkt", name: "Zielpunkt", text: "In den Filialen der insolventen Handelskette Zielpunkt beginnt der Abverkauf: minus 10 Prozent auf alles.", beleg: "belegt", quelle: "https://www.tt.com/artikel/10834620/zielpunkt-pleite-10-auf-alles" },
  { tag: 2, monat: 12, jahr: 1927, art: "geburt", id: "ford-model-a", name: "Ford Model A", text: "Ford stellt das Model A vor. Die Tin Lizzie hat einen Nachfolger.", beleg: "belegt", quelle: "https://wikiwand.com/en/articles/Ford_Model_A_(1927)" },
  { tag: 4, monat: 12, jahr: 1991, art: "tod", id: "pan-am", name: "Pan Am", text: "Die Fluglinie Pan Am stellt nach 64 Jahren den Flugbetrieb ein.", beleg: "belegt", quelle: "https://www.britannica.com/EBchecked/topic/440588/Pan-American-World-Airways-Inc" },
  { tag: 5, monat: 12, jahr: 1854, art: "geburt", id: "litfasssaeule", name: "Litfaßsäule", text: "Der Berliner Polizeipräsident erlaubt Ernst Litfaß seine Annoncier-Säulen. Die Litfaßsäule ist geboren.", beleg: "belegt", quelle: "https://www.wikiwand.com/en/articles/Morris_column" },
  { tag: 6, monat: 12, jahr: 1877, art: "geburt", id: "phonograph", name: "Phonograph", text: "Thomas Edison nimmt mit seinem Phonographen Mary Had a Little Lamb auf – eine der ersten Aufnahmen einer menschlichen Stimme.", beleg: "belegt", quelle: "https://www.theparisreview.org/blog/2012/12/06/and-everywhere-that-mary-went/" },
  // ── ergänzt 2026-11-29 (KW 48) ──
  { tag: 7, monat: 12, jahr: 1972, art: "tod", id: "mondflug", name: "Bemannter Mondflug", text: "Apollo 17 hebt vom Kennedy Space Center ab – zur letzten bemannten Mondlandung. Seither war niemand mehr dort oben.", beleg: "belegt", quelle: "https://www.nasa.gov/image-article/this-week-nasa-history-apollo-17-final-crewed-mission-moon-launches-dec-7-1972" },
  { tag: 8, monat: 12, jahr: 1995, art: "tod", id: "stiller-8-dezember", name: "Stiller 8. Dezember", text: "Erstmals dürfen Österreichs Geschäfte zu Maria Empfängnis aufsperren. Der stille Feiertag vor Weihnachten wird zum Einkaufstag.", beleg: "belegt", quelle: "https://www.vol.at/maria-empfaengnis-seit-1995-oeffnet-der-handel-auch-am-feiertag/5049146" },
  { tag: 9, monat: 12, jahr: 1968, art: "geburt", id: "computermaus", name: "Computermaus", text: "Douglas Engelbart führt in San Francisco 90 Minuten lang vor, was ein Computer mit einer Maus kann. Die Welt sieht zum ersten Mal den kleinen Kasten mit Kabel.", beleg: "belegt", quelle: "https://www.sri.com/hoi/computer-mouse-and-interactive-computing/" },
  { tag: 10, monat: 12, jahr: 1868, art: "geburt", id: "ampel", name: "Verkehrsampel", text: "Vor dem Parlament in London wird die erste Ampel der Welt aufgestellt – noch mit Gaslicht betrieben.", beleg: "belegt", quelle: "https://de.wikipedia.org/wiki/10._Dezember" },
  { tag: 11, monat: 12, jahr: 2016, art: "tod", id: "db-nachtzug", name: "Nachtzug der Deutschen Bahn", text: "Die Deutsche Bahn steigt aus dem Nachtzug aus. Die ÖBB übernehmen sechs Verbindungen – der Schlafwagen reist ab heute mit österreichischem Pass.", beleg: "belegt", quelle: "https://wien.orf.at/news/stories/2801767/" },
  { tag: 12, monat: 12, jahr: 1901, art: "geburt", id: "funktelegrafie", name: "Drahtlose Telegrafie", text: "Auf dem Signal Hill in Neufundland hört Guglielmo Marconi die leisen Morse-Klicks des Buchstabens S. Zum ersten Mal hat ein Funksignal den Atlantik überquert.", beleg: "belegt", quelle: "https://ethw.org/Milestones:Reception_of_Transatlantic_Radio_Signals%2C_1901" },
  { tag: 13, monat: 12, jahr: 2009, art: "tod", id: "suedbahnhof", name: "Wiener Südbahnhof", text: "Der Wiener Südbahnhof schließt seine Pforten, die Züge halten fortan in Meidling. Im Jänner kommen die Bagger.", beleg: "belegt", quelle: "https://www.vol.at/abschied-vom-sdbahnhof-groer-bahnhof-jetzt-in-meidling/1964886" },
  // ── ergänzt 2026-12-06 (KW 49) ──
  { tag: 15, monat: 12, jahr: 2017, art: "tod", id: "aim", name: "AOL Instant Messenger", text: "Nach 20 Jahren geht der AOL Instant Messenger vom Netz. Die Freundesliste meldet sich nicht mehr.", beleg: "belegt", quelle: "https://abc7ny.com/post/aim-shuts-down-after-20-years/2500981/" },
  { tag: 16, monat: 12, jahr: 2000, art: "tod", id: "zdf-hitparade", name: "ZDF-Hitparade", text: "Uwe Hübner moderiert die letzte ZDF-Hitparade – nach 368 Folgen seit 1969. Der Schlager verliert seinen Samstagabend.", beleg: "belegt", quelle: "https://www.zdfheute.de/panorama/zdf-hitparade-dieter-thomas-heck-100.html" },
  { tag: 17, monat: 12, jahr: 1903, art: "geburt", id: "motorflug", name: "Motorflug", text: "Bei Kitty Hawk hebt Orville Wright zum ersten Motorflug ab: 12 Sekunden, rund 37 Meter. Der Himmel wird zum Verkehrsweg.", beleg: "belegt", quelle: "https://www.nasa.gov/history/120-years-ago-the-first-powered-flight-at-kitty-hawk/" },
  { tag: 18, monat: 12, jahr: 2003, art: "tod", id: "dampfschiff-marine", name: "Dampfschiff der Marine", text: "Die Deutsche Marine stellt den Zerstörer Lütjens außer Dienst – ihr letztes Schiff mit Dampfantrieb. Die Kessel bleiben kalt.", beleg: "belegt", quelle: "https://en.wikipedia.org/wiki/German_destroyer_L%C3%BCtjens" },
  { tag: 19, monat: 12, jahr: 2011, art: "tod", id: "saab", name: "Saab", text: "Der schwedische Autobauer Saab meldet Konkurs an. Nach 65 Jahren im Autogeschäft ist Schluss.", beleg: "belegt", quelle: "https://money.cnn.com/2011/12/19/autos/saab_bankrupt/index.htm" },
  { tag: 20, monat: 12, jahr: 1924, art: "geburt", id: "schilling", name: "Schilling", text: "Das Schillingrechnungsgesetz wird beschlossen: 10.000 Kronen werden zu einem Schilling. Die Krone tritt ab.", beleg: "belegt", quelle: "https://www.oenb.at/en/About-Us/History/1922-1938.html" },
  // ── ergänzt 2026-12-13 (KW 50) ──
  { tag: 21, monat: 12, jahr: 2007, art: "tod", id: "grenzbalken", text: "Tschechien, die Slowakei, Ungarn und Slowenien treten dem Schengen-Raum bei. Auch an Österreichs Ostgrenze gehen die Schlagbäume hoch.", beleg: "belegt", quelle: "https://www.oesterreich.gv.at/themen/eu_und_international/oesterreich_in_der_eu/Seite.249203.html" },
  { tag: 22, monat: 12, jahr: 1920, art: "geburt", id: "rundfunk", name: "Rundfunk in Deutschland", text: "Vom Funkerberg in Königs Wusterhausen geht ein Weihnachtskonzert in den Äther – die erste Rundfunksendung in Deutschland. Bald steht das Radio in der Stube.", beleg: "belegt", quelle: "https://www.evangelisch.de/inhalte/179439/19-12-2020/weihnachtskonzert-vom-funkerberg-vor-100-jahren-erste-oeffentliche-rundfunkaussendung-deutsch" },
  { tag: 23, monat: 12, jahr: 1947, art: "geburt", id: "transistor", name: "Transistor", text: "Bardeen und Brattain führen in den Bell Labs ihren Transistor vor. Für die Elektronenröhre beginnt das lange Verglühen.", beleg: "belegt", quelle: "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/" },
  { tag: 24, monat: 12, jahr: 1818, art: "geburt", id: "stille-nacht", name: "Stille Nacht", text: "In der Kirche St. Nikolaus in Oberndorf singen Joseph Mohr und Franz Xaver Gruber zum ersten Mal Stille Nacht, heilige Nacht.", beleg: "belegt", quelle: "https://www.stillenacht.at/en/history-of-the-song" },
  { tag: 25, monat: 12, jahr: 1990, art: "geburt", id: "www", name: "World Wide Web", text: "Am Christtag läuft am CERN der erste Webserver von Tim Berners-Lee. Niemand ahnt, wie viele Telefonbücher, Lexika und Reisebüros er überleben wird.", beleg: "belegt", quelle: "https://www.historyofinformation.com/detail.php?id=1025" },
  { tag: 26, monat: 12, jahr: 1952, art: "geburt", id: "fussball-live-tv", name: "Fußball live im Fernsehen", text: "Der NWDR überträgt erstmals ein Fußballspiel live: St. Pauli gegen Hamborn 07 im Pokal. Der Stadionbesuch bekommt Konkurrenz im Wohnzimmer.", beleg: "belegt", quelle: "https://www.tagesspiegel.de/kalenderblatt-was-geschah-am-26-dezember-15081957.html" },
  { tag: 27, monat: 12, jahr: 2018, art: "tod", id: "spex", name: "Spex", text: "Die Musikzeitschrift Spex erscheint zum letzten Mal gedruckt – nach 38 Jahren Popdiskurs auf Papier.", beleg: "belegt", quelle: "https://www.berliner-zeitung.de/article/nachruf-auf-die-zeitschrift-spex-die-mutter-des-deutschsprachigen-popdiskurses-1399743" },
];

const ART = { tod: "Todestag", geburt: "Geburtstag", siechtum: "Beginn des Siechtums", auferstehung: "Auferstehung" };
export const artText = (a) => ART[a];

// Gedenktage für ein Datum (heute) und den nächsten danach
export function gedenkenAm(datum = new Date()) {
  const t = datum.getDate(), m = datum.getMonth() + 1, y = datum.getFullYear();
  const heute = gedenktage.filter((g) => g.tag === t && g.monat === m);
  const schluessel = (g) => {
    const d = new Date(y, g.monat - 1, g.tag);
    if (d < new Date(y, m - 1, t)) d.setFullYear(y + 1);
    return d;
  };
  const naechste = [...gedenktage].filter((g) => !(g.tag === t && g.monat === m)).sort((a, b) => schluessel(a) - schluessel(b));
  return { heute, naechster: naechste[0], naechsterDatum: naechste[0] ? schluessel(naechste[0]) : null, jahrHeute: y };
}
