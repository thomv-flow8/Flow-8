# Flow8 — openstaande punten

Geprioriteerd. Werk dit bij zodra iets af is. Het volledige historische logboek staat in
`flow8-werklijst-fase2.md`. Elk groot traject: eerst Analyse → Gevolgen → Oplossing, dan pas bouwen.

## Praktisch / eerst doen
- [x] **Cloud Functions op Node 22** — gedaan op 23 september 2026, ruim vóór de uitzetdatum van
      30 oktober. Alleen `engines.node` in `functions/package.json` gewijzigd; firebase-admin (12.7.0) en
      firebase-functions (6.6.0) zijn bewust niet meegegaan, zodat een probleem niet op twee oorzaken
      kon wijzen. Resend loopt via `fetch` op de REST-API, geen pakket, dus daar veranderde niets.
      Beide functies opnieuw gebouwd en getest: inloggen (zetGebruikersClaim) en een mail versturen
      (verstuurMail, inclusief secret en afzender).
- [x] **Publiceren naar GitHub Pages** — gecontroleerd op 10 september 2026: de versie op GitHub is
      gelijk aan het canonieke bestand.
- [x] **Firebase Authorized domains** — gecontroleerd op 13 september 2026 via de publieke Auth-config:
      `thomv-flow8.github.io` staat erin (nodig voor inloggen met Google).
- [x] **RTDB-rules: admin kan zich naar een ander bedrijf verplaatsen** — opgelost en live op
      10 september 2026. In de admin-tak van `flow8/gebruikers/$uid` moet `bedrijfId` bij een
      bestaand profiel gelijk blijven (verwijderen mag). Getest: account aanmaken, rol wijzigen,
      toegang blokkeren/verlenen en verwijderen werken nog.
- [x] **Cloud Function mail-wrapper deployen** — bevestigd op 13 september 2026: de huisstijl-mail
      (`bouwMailHtml`) staat live.
- [x] **Huisstijl-mail verfijnd** (13 september 2026) — titel 18px, bedrijfsnaam 20px; het logo wordt
      bij het uploaden automatisch bijgesneden (`bereidLogoVoor`) en krijgt in de mail vaste
      afmetingen (max 220×64px, ook goed in Outlook). De kaartmarker behoudt nu de verhouding.
- [x] **Homa-logo opnieuw uploaden + testmail** — gedaan en goedgekeurd op 13 september 2026 (mail,
      kaart en werkbon-PDF). Andere bedrijven: logo één keer opnieuw uploaden voor de nieuwe weergave.
- [ ] **Resend: eigen domein verifiëren + `MAIL_FROM` aanpassen** — nu staat live nog het testadres
      `onboarding@resend.dev`, dat alleen naar het eigen Resend-adres mailt. Voorwaarde vóór mails
      naar echte klanten. Gekozen model (23 september 2026): **één Flow8-domein voor alle bedrijven**,
      met de bedrijfsnaam als afzendernaam ervoor. Te claimen domein: `flow-8.nl`.
      Stappen die nog open staan: domein claimen → in Resend toevoegen → SPF/DKIM bij de registrar →
      `MAIL_FROM` in `functions/.env` omzetten → `verstuurMail` deployen → testen met een ontvanger
      buiten het eigen domein. Aan de code hoeft dan niets meer te gebeuren.
      Later mogelijk: een veld `mailAfzender` per bedrijf voor klanten die hun eigen domein verifiëren.
- [x] **Mail-contrast deployen** — gedeployd op 4 november 2026 (samen met de eerste deploy van `demoAanvraag`, het demoformulier van de site; ontvanger `DEMO_NAAR` = info@flow-8.nl, opgeslagen in `functions/.env.flow8-715de`, niet in git): de grijze teksten in `bouwMailHtml`
      (label in het gegevensvak, de twee voetregels en "verstuurd via Flow8") zijn van #8b96a6/#a2acba
      naar #5a6575 gegaan, contrast nu ruim 5:1. Live na `cd flow8-functions && firebase deploy --only functions`.
- [x] **Werkbon-/werkorder-PDF en werkbonmail nagelopen** — 4 november 2026. In de werkbon-PDF ging tekst
      door `esc()`, waardoor "Jansen &amp; Zn." en 2&quot; letterlijk zo in de PDF kwamen; nu `_pdfTxt()`.
      De voettekst van beide PDF's staat op twee regels (naam, adres en contact; daaronder KvK en btw, alleen
      wat is ingevuld) via `_pdfZetVoet`. Bedragen tonen weer "€ 64,20" met spatie. De standaardtekst van de
      werkbonmail heeft een samenvatting (`{samenvatting}`: bonnummer, datum, adres, uitgevoerd door).
- [x] **Afzendernaam en antwoordadres in de mail** — 23 september 2026, gedeployd. Het adres komt uit
      `MAIL_FROM`, de naam ervoor uit `instellingen/bedrijf/naam`, dus de ontvanger leest de naam van het
      bedrijf en niet Flow8. Nieuw is `reply_to`: het algemene adres van het bedrijf, met de verzender als
      terugval — daarvóór kwam een antwoord van een klant nergens uit. Beide velden gaan door
      `_headerVeilig`: zonder dat kon een bedrijfsnaam met een regeleinde een extra header (bcc) toevoegen.
      Dertien tests op de helpers, inclusief injectiegevallen. Nog te testen in de praktijk door Thomas,
      samen met de domeinomzetting.
- [x] **Planning dagweergave toonde niet alle opdrachten** — opgelost op 13 september 2026. Opdrachten
      zonder starttijd (163 van 732) vielen weg; nu een rij "Zonder tijd", een kolom "Niet toegewezen",
      een meerekkend rooster en een teller.
- [x] **Opdrachten van monteurs buiten de planning apart tonen** — 13 september 2026: rij/kolom
      "Niet in planning" in week- en dagweergave, "Verwijderde medewerker" in paneel en lijst. Niets
      gewijzigd of verwijderd. (Oorspronkelijke melding hieronder.)
- [x] **Serviceklant niet bijgewerkt na afronden door monteur** — 13 september 2026: de monteur-route
      (`fsWerkbonStatusNaarPlanning`) werkte laatsteDatum/volgendeDatum niet bij; nu via gedeelde
      `_skNaServicebeurt` (alleen vooruit, ook bij 'verwerkt').
- [x] **Eenmalige reparatie gemiste servicedatums** — uitgevoerd 16 september 2026: 40 klanten met een
      afgeronde servicebeurt (april/mei/juli 2026) kregen laatsteDatum + volgendeDatum. Gecontroleerd:
      40/40 correct. Klanten met volgendeDatum: 255 → 295; nog 799 actieve klanten zonder datum (Outsmart).
- [x] **Jaarplanner serviceklanten (groot traject)** — KLAAR 16-09; oude auto-planner vervallen. — concept + preview goedgekeurd 13 september 2026.
      Besluiten: speelruimte instelbaar via Instellingen → Planning (start: halfjaarlijks ±3 wk,
      jaarlijks ±6 wk, 2/3-jaarlijks ±2 mnd); periode kiesbaar (3/6/12 mnd of van–tot, standaard 6);
      ankerdatum/voorkeurweek = zachte wens + vinkje "vaste afspraak"; seizoen volgt uit historie.
      Fases: 0 snelinvoerscherm "Datums invoeren": KLAAR 16-09 (typen + Enter, plakvak, geen export
      uit Outsmart mogelijk — invoeren blijft handwerk) ·
      1 instellingen + vinkje: KLAAR 16-09 (speelruimte per interval + standaardperiode, vinkje "vaste afspraak") ·
      2a jaarverdeling berekenen + voorstelscherm: KLAAR 16-09 (periode, achterstallig, klanten zonder
      datum, bestaande planning telt mee) · 2b vastleggen: KLAAR 16-09 (planMaand + bron/datum per klant,
      contractdatum blijft) · 3a dagen en routes per maand: KLAAR 16-09 (stap 3 voedt de bestaande
      rekenkern met de klanten van de gekozen maand; duplicaatcheck slaat al ingeplande over) ·
      3b opruimen: KLAAR 16-09 (knop "Auto-plannen" en de oude maandkeuze verwijderd; dagcapaciteit
      houdt nu rekening met uren die al op die dag staan).
- [x] **"Slimme dagplanning" heet nu "Route"** — 13 september 2026: route-icoon; de route wordt direct
      berekend bij het kiezen van een monteur, datum of via de knop per dag (`_dpAutoBereken`).
      "Bereken tijden" heet nu "Opnieuw berekenen". Tijden overnemen blijft een bewuste stap.
      Daarna: na slepen pas doorrekenen na ~1 s pauze (één Google-aanvraag), verouderde antwoorden
      genegeerd (`_dpRouteVersie`), "Tijden overnemen" geblokkeerd zolang de tijden niet kloppen, en
      "Opnieuw berekenen" alleen zichtbaar als er geen geldige route is.
- [x] **Oude route-wizard opgeruimd** — 16 september 2026: 469 regels verwijderd (openRouteWizard,
      _renderRWStap1/2, _genRouteVoorstel, _rwKalenderHtml, postcodeNummer, _optimaliseerPostcode) plus
      de knopkoppeling. minToTijd is behouden. Route-optimalisatie zit in Route en in de jaarplanner.
- [x] **Namenarchief verwijderde medewerkers** — 13 september 2026: `medewerkersArchief` (naam, rol,
      datum) wordt bij verwijderen gevuld; planning, paneel, lijst en werkbon-uren tonen "Naam · verwijderd".
      Eenmalig aangevuld: `mo043vnte2ar` = Perry Windt (oud record), `mqyu6fdxzfzk` = Jonny Visser.
      Dubbel label ("Verwijderde medewerker, Verwijderde medewerker") hersteld.
- [x] **99 oude opdrachten zonder geldige monteur** — 86 van een verwijderde medewerker (`mo043vnte2ar`,
      mei–juli 2026) en 13 van Jeremy Smits (rol magazijn, juni–augustus). Onzichtbaar in dag- én
      weekweergave. Kiezen: opruimen, opnieuw toewijzen of apart tonen.
- [x] **Verwijderde medewerkers telden mee bij "Afwezig vandaag"** — opgelost op 13 september 2026.
      Tellingen (dashboard, verlof, verzuim, goedkeuringsmelding) slaan verwijderde medewerkers over;
      "vandaag" ook inactieve. Bij verwijderen volgt een waarschuwing bij lopend verzuim / open aanvragen.
- [x] **Extra locatie in opdracht werd niet opgeslagen** — opgelost op 13 september 2026. Het
      locatievenster (en "Nieuwe debiteur") opende in dezelfde modal en verving het opdrachtformulier;
      nu een venster erboven (`openBovenModal`). Locatie komt in de keuzelijst, ook bij servicecontract-klanten.
- [x] **Werkbonnen-kop in klantpanelen** — 13 september 2026: zelfde uitklapbare kop als contactpersonen,
      locaties, pompen en mails (debiteur, serviceklant, object, pomp), ook bij 0 werkbonnen.
- [x] **Register: foto's boven de kaart + checklist-kop** — 13 september 2026: bij pomp → Installatie en
      in het objectdetail staan de foto's boven de kaart; checklists hebben dezelfde uitklapbare kop.
      Werkbonnen en checklists staan op desktop naast elkaar, op mobiel onder elkaar.
- [x] **Rapportage → Medewerkers (was "Persoonlijk")** — 13 september 2026: cirkeldiagrammen
      medewerkers per rol en ingezette uren per rol (% in de legenda) en een staafdiagram per maand
      (gewerkt, verlof, verzuim, overuren). Gewerkt = roosteruren − verlof − verzuim (keuze A).
- [x] **Percentages op de ring ook op andere rapportagepagina's?** — besloten 13 september 2026: niet nodig.
- [x] **Verzuimrecords van verwijderde medewerkers** — besloten 13 september 2026: bewaren. Ze staan in
      de RTDB en tellen nergens meer mee.
- [x] **Assemblage-mail: klantnaam leeg** — opgelost op 13 september 2026: werkorder-mail gebruikt nu
      _woKlantKort (ook "T.b.v. voorraad") en de standaard contactpersoon; _mailTekstOpschonen haalt
      een losse streep en "Beste ," weg in werkorder-, werkbon- en planningsmails.

- [x] **Rode offline-balk bleef staan op iPhone** — gevonden bij het testen van de fotoqueue op
      24 september 2026, opgelost dezelfde dag. Desktop had er geen last van. Oorzaak: `forceerHerverbinding`
      zette de database offline en 300 ms later weer online. iOS bevriest JavaScript zodra je de app
      verlaat — precies wat je doet om vliegtuigmodus om te zetten — en gebeurde dat tussen die twee
      stappen, dan bleef de database bewust offline én bleef `_herverbindBezig` op `true` staan, waardoor
      elke volgende poging meteen terugkeerde. Alleen een herlaadactie hielp nog.
      Opgelost met drie dingen: `goOnline()` (idempotent) als eerste stap in zowel `probeerHerverbinden`
      als `forceerHerverbinding`, `goOnline()` ook in de foutafhandeling, en een **tijdstempel** in plaats
      van een vangnet-timer om een klemmende vlag te herkennen — een timer gaat bij het bevriezen
      immers net zo goed verloren als de timer die hem moest vrijgeven. 9 tests, inclusief het
      bevriesscenario.

- [x] **Rode strook bovenaan bleef staan (iPhone, Safari)** — 24 september 2026, in twee stappen.
      Eerste verklaring was mis: de balk zou zijn rood in de veilige zone achter klok en batterij
      schilderen, dus is hij onder `--safe-top` gezet. Dat hielp niet, en achteraf logisch — in Safari is
      die zone nul; alleen als geïnstalleerde app heeft hij hoogte. (De wijziging is blijven staan: voor
      wie de app wél vanaf het beginscherm gebruikt is het correct.)
      Werkelijke oorzaak: Safari kleurt zijn **eigen bovenrand** naar de kleur van de pagina, en dat
      verversen gebeurt niet betrouwbaar. Zolang de rode balk de bovenrand raakte, bleef die rand rood
      nadat de balk zelf al weg was. Oplossing: de balk zweeft nu, met 8px ruimte rondom en afgeronde
      hoeken, zodat de bovenste pixels altijd de donkere app-achtergrond zijn. Preview vooraf beoordeeld.
      In de app is maar één rood element, dus een tweede boosdoener was uitgesloten.
- [x] **Werkorder-foto's aanklikken om te bekijken** — 24 september 2026, op verzoek. Werkbonnen hadden
      dit al; werkorders niet. Hergebruikt de bestaande `openFotoViewer`, en geeft alle foto's van díé
      sectie mee zodat je kunt doorbladeren. De startpositie wordt geteld binnen de foto's die echt een
      afbeelding hebben, zodat een wachtende foto zonder url de telling niet verschuift. 7 tests.
      Checklist-foto's in een werkbon kregen dezelfde behandeling (5 tests): daar komt de bron van een
      wachtende foto uit de lokale voorbeeldweergave, want in de werkbon staat alleen een plaatshouder.

- [x] **Checklist-fotoveld als volwaardige kaart** — 25 september 2026, op verzoek. Het veld toonde een
      kale tegel van 64px; nu dezelfde kaart als de sectie Foto’s, met de bestaande stijlklassen
      (`wbx-foto-item` e.v.): thumbnail die de viewer opent, "Foto N", tekenknop, kruisje **met
      bevestiging** (die ontbrak) en een bijschriftveld dat zichzelf na 700 ms opslaat in het
      checklistantwoord (`{url, naam, bijschrift}`). Een wachtende foto toont het wolkje én
      "wacht op upload" in het label; de tekenknop is dan verborgen, want de overlay stuurt het
      resultaat meteen naar Storage en heeft een bestaande URL nodig.
      `_wbFotoTekenOverlay` heeft daarvoor een derde, optionele parameter gekregen
      (`{bewaarUrl, naOpslaan}`): zonder die parameter werkt hij als vanouds op het fotorecord in
      Firestore, met die parameter schrijft de checklist zijn eigen antwoord weg. Preview vooraf
      beoordeeld.

## Grote trajecten (elk een eigen analyse-sessie; op business-prioriteit kiezen)
- [x] **Offline upload veldwerk — VOLLEDIG AFGEROND op 28 september 2026.** De queue zelf bestond al:
      `flow8-fotoqueue` in IndexedDB, met een flush zodra de verbinding terug is en elke 30 seconden.
      Werkbon-, werkorder- en checklist-foto's lopen er nu alle drie goed doorheen. Hieronder het
      volledige verloop, inclusief de twee dubbele-foto-oorzaken die pas bij het testen boven water kwamen:
      - [x] **A. Werkorder-foto's** — 23 september 2026. Ze stonden in dezelfde queue met
        `werkbonId: WO_<id>`, en de generieke flush schreef ze weg naar `werkbonnen/WO_<id>/fotos` —
        een werkbon die niet bestaat. De foto kwam dan wel in Storage maar de werkorder raakte de
        verwijzing kwijt; voor een monteur weigerde de rule het zelfs, waarna het item elke 30 seconden
        opnieuw werd geprobeerd. Nu een eigen route (`_fqWerkorderFoto`) die de URL in de werkorder zet,
        of die nu open staat of niet, en het item opruimt als de werkorder verdwenen is. 12 tests.
      - [x] **B. Checklist-foto's** — 23 september 2026. Gingen rechtstreeks naar Storage, dus zonder
        bereik verdwenen ze met een toast. Nu eerst de queue in. In de werkbon komt een **plaatshouder
        zonder URL** (`{_localId, _pending, naam}`) in plaats van een `blob:`-adres: dat laatste bestaat
        alleen in dat ene tabblad en zou bij een collega een gebroken plaatje geven. De voorbeeldweergave
        komt uit de lokale queue, het tegeltje toont een klokje, en `_fqChecklistFoto` zet na de upload de
        echte URL op zijn plaats — werkbon open of dicht. Checklist herkend op templateId met de index als
        terugval; verdwenen werkbon of checklist ruimt het item op. Verwijdert de monteur een wachtende
        foto, dan gaat het queue-item mee. 12 tests.
      - [x] **C1. Eén bron voor de verbinding** — 24 september 2026. De queue keek naar
        `navigator.onLine`, terwijl de rest van de app `.info/connected` gebruikt via `_fbVerbonden` — precies
        omdat die eerste op iOS blijft hangen na vliegtuigmodus. De flush wordt nu afgetrapt vanuit
        `zetOfflineBanner` zodra de verbinding echt terug is; het `online`-event van de browser doet niets
        meer. De interval van 30 seconden kijkt ook naar `_fbVerbonden`.
      - [x] **C2. Pogingenteller** — 24 september 2026. Elk item telt mislukte pogingen en onthoudt de
        laatste fout; na 10 laat de automatische flush het met rust, zodat er niet elke 30 seconden
        zinloos verkeer is. Het pilletje onderin wordt dan rood ("1 foto komt niet weg — tik om opnieuw
        te proberen"); een tik zet de teller terug en probeert het meteen. De drie routes zitten nu in
        `_fqWerkbonFoto` / `_fqWerkorderFoto` / `_fqChecklistFoto`, met `flushFotoQueue` als dunne verdeler.
        11 tests. (`_fqAantal` verviel en is verwijderd.)
      - [x] **Dubbele foto's na herstel van de verbinding** — gevonden bij Thomas' test op
        25 september 2026. Bij werkorders en checklists staan de foto's ín het document, en de flush
        zocht de wachtende foto alleen op `_localId`; vond hij die niet, dan plakte hij er een nieuwe
        achteraan. Het item werd pas uit de wachtrij gehaald ná bevestiging door Firestore, en die kan
        bij een net herstelde verbinding seconden duren — liep de ronde van 30 seconden er intussen
        doorheen, dan werd dezelfde foto opnieuw geüpload en toegevoegd.
        Opgelost met twee gedeelde helpers: `_fqUploadEenmalig` bewaart de URL op het wachtrij-item, zodat
        een bestand nooit twee keer naar Storage gaat, en `_fqZetFotoUrl` herkent een foto ook aan zijn
        URL en voegt alleen toe als hij écht nergens staat (bijschrift blijft behouden). Ook de losse
        werkbon-foto loopt nu via dezelfde upload-helper. 10 tests; de zes bestaande suites bijgewerkt
        en allemaal groen.
      - [x] **"Wacht op upload" ontbrak bij werkorders** — 25 september 2026: `_woFotosToevoegen` riep
        `_updateFqBanner()` niet aan, de andere twee wel.
      - [x] **Dubbele foto's, de echte oorzaak** — 25 september 2026. De eerste reparatie (idempotent
        bijwerken) hielp op desktop maar niet in Safari op de iPhone. De consolegegevens wezen het aan:
        beide foto's hadden **hetzelfde bestandspad in Storage, maar een ander downloadtoken**. Het
        bestand was dus twee keer geüpload, en omdat Firebase bij elke upload een nieuw token geeft en
        het vorige ongeldig maakt, kreeg de eerste foto een vraagteken.
        Twee aannames klopten niet. Een uploadtaak faalt zonder verbinding **niet** meteen maar blijft
        tot tien minuten opnieuw proberen, dus de directe poging van bij het toevoegen leefde nog toen
        de flush begon — twee routes, één item. En de dubbelcheck op URL zag die twee als verschillende
        foto's, want de tokens verschilden. Op desktop viel het niet op omdat DevTools de aanvraag
        meteen afbreekt.
        Opgelost met `_fqVerwerkItem`: een grendel per wachtrij-item, waarbij de tweede aanklopper de
        belofte van de eerste terugkrijgt in plaats van zelf te beginnen. Plus `_fqZelfdeBestand`, dat
        URL's op hun pad vergelijkt en de parameters negeert — het vangnet als er ooit tóch twee
        uploads doorheen glippen, bijvoorbeeld vanuit twee tabbladen. 12 tests; de acht andere suites
        meegetrokken en groen.
      - [x] **C3. Werkorder-foto's een plaatshouder geven** — 28 september 2026. Er stond een
        `blob:`-adres in het document; dat bestaat alleen in het tabblad dat het maakte, dus een
        collega zag een gebroken plaatje. Nu dezelfde plaatshouder als bij de checklist
        (`{_localId, _pending, naam}`, zonder URL) en de voorbeeldweergave uit de lokale queue.
        De map `_clVoorbeeldUrls`/`_clVoorbeeldUrl` was niet checklist-specifiek en heet nu
        `_fqVoorbeeldUrls`/`_fqVoorbeeldUrl` — één mechanisme voor beide, geen tweede kopie.
        Ontbreekt het voorbeeld (ander toestel), dan een leeg tegeltje met camera-icoon in plaats
        van een kapot plaatje. `_woOpenDetail` registreert de voorbeelden opnieuw uit de queue,
        anders bleef een tegeltje na een herstart leeg; de werkbon deed dat al. De fotoviewer
        gebruikt dezelfde bron-logica, zodat de positie blijft kloppen. Oude records met een
        `blob:`-URL genezen vanzelf zodra hun wachtrij-item wegschrijft.
      - [x] **Los randje** — 28 september 2026: de retry in `dbSaveItem` kijkt nu naar
        `_fbVerbonden` in plaats van `navigator.onLine`. Daarmee is `navigator.onLine` nergens in
        de app meer in gebruik (alleen nog in toelichtende comments).
      - [x] **Teller wachtende wijzigingen sluitend** — 28 september 2026, gevonden bij het losse
        randje. `_pendingWrites` werd bij een mislukte schrijfactie nooit verlaagd (en elke retry
        telde er nog eens bij op), terwijl een geslaagde schrijfactie die níet had opgehoogd de
        teller juist wél verlaagde. De offline-balk kon dus wijzigingen melden die er niet waren,
        of er te weinig. Nu meldt elke aanroep precies af waarvoor hij zich heeft aangemeld.
- [ ] **Goedkeuring stap B** — meerdere verplichte goedkeurders met tussenstatus. Raakt vier
      modules en ~49 plekken met `goedgekeurd`. Groot; lagere prioriteit; eerst concept + statusmodel.
- [ ] **Maillog fase 3** — Resend delivery-status via webhook + geplande/automatische mails
      (status-change triggers). Vereist uitbreiding van `flow8-functions/`.
      **Wacht op het Resend-domein** (besloten 29 september 2026): zolang `MAIL_FROM` op het
      testadres staat gaan mails alleen naar het eigen Resend-adres, en valt er geen aflevering
      terug te koppelen. Fase 1 (loggen), 2a (bij de debiteur) en 2b (centraal overzicht) zijn af;
      elk record staat nu vast op `status: verzonden`.
      Twee delen: (1) een webhook-endpoint dat Resend aanroept en de status bijwerkt naar
      afgeleverd/geopend/mislukt — publiek endpoint, dus signature-check nodig; (2) geplande en
      automatische mails bij een statuswijziging, waarvoor een periodieke planner nodig is.
- [x] **Spoed als prioriteitsvlag** — bij controle op 24 september 2026 bleek dit al gedaan; de lijst
      liep achter. Er is een losse vlag `o.spoed` met helper `_isSpoed()`, die oude records met
      `status==='spoed'` nog herkent; een rode badge náást de statusbadge; een knop "Spoed" in het
      opdrachtpaneel; en bij bewerken wordt een oude spoed-status omgezet naar `ingepland`. Ook de
      teller in de filterbalk telt via `_isSpoed()`, dus niet op status.
- [x] **Punt 4B — 30 september 2026, gebouwd en getest.** Contracttypes kennen nu een `soort`:
      **basis** (A, C, D, E — levert geplande beurten op, een klant heeft er één) of **aanvulling**
      (bij Homa: B, de 24-uurs storingsdienst, geldt bovenop het basiscontract).
      Serviceklant krijgt `aanvulling` (één code) in plaats van de vaste vlag `heeftBContract`.
      **Het inzicht kwam van Thomas:** op de lijst stond "aanvullend contracttype structureel" en ik
      las dat als "meerdere contracttypes per klant". Het zijn twee soorten dingen, geen lijst van
      hetzelfde. Eén veld en geen lijst — meer dan één aanvulling wordt rommelig, en een keuzelijst
      met "geen" bovenaan houdt dat vanzelf zo.
      **Geen migratie:** `klantAanvulling(k)` leest ook het oude veld, dus 1102 records blijven
      werken en gaan vanzelf om bij bewerken. Zelfde aanpak als bij `verzuimTekst()`.
      **Onzichtbaar zonder aanvullingen:** heeft een bedrijf er geen ingericht, dan verdwijnt het
      hele onderdeel uit de interface.
      Basiscontract-keuzelijsten filteren aanvullingen eruit; de contract-import schrijft beide
      kanten bij zodat een import een aanvulling ook kan wéghalen bij een al bewerkte klant.
      B stond niet meer in de contractenlijst van Homa en is opnieuw aangemaakt, nu als aanvulling.
- [ ] **Meerdere aanvullingen per klant** — nu kan er één. Als een bedrijf er ooit twee tegelijk
      nodig heeft, wordt `aanvulling` een lijst. Dat is een migratie plus alle leesplekken; bewust
      niet vooruitgelopen, want met vinkjes in plaats van een keuzelijst nodig je uit tot rommel.
- [x] **H12 fase 1** — licenties tellen en tonen (11 november 2026, commits 9f7558b en b64eb81). Instellingen ›
      Abonnement; gegevens in `flow8/licenties/{bedrijfId}` (lezen: beheerder of platformbeheer; schrijven: platformbeheer,
      de beheerder alleen opzeggingen per de einddatum). Cloud Functions `licentieGebruik` en `licentieAbonnement` tellen
      actieve accounts per soort, `licentieDagelijks` (02:30) zet opgezegde accounts na de einddatum op inactief en een
      opgezegd abonnement op gestopt (90 dagen alleen bekijken). Soort per account: veld `licentie`, anders monteur =
      werkbon, overige rollen = kantoor; de beheerder kiest zelf. Zes tests in de Rules Playground geslaagd.
      Let op bij een eerste database-trigger in een project: Eventarc heeft een paar minuten nodig, de eerste deploy faalt dan.
- [ ] **H12 fase 2** — aanpassen en afdwingen: de beheerder past zelf het aantal licenties aan (wizard); een account
      zonder vrije licentie kan niet inloggen; een kantoorlicentie kan geen werkbonnen invullen; een gestopt abonnement is
      alleen-lezen. Vraagt claims (`lic`), rules en app samen. Daarmee ook dicht: nu kan een beheerder een monteur op
      kantoor zetten (goedkoper) terwijl die gewoon werkbonnen blijft invullen.
      Stand 13 november 2026: stap 1–4b live (wizard, vrije licentie, werkbonlicentie, kantoor vult niet in). Stap 5
      (gestopt = alleen bekijken) gebouwd: claim `ro` + trigger `licentieStatus`, 21 RTDB-schrijfregels op de status,
      Firestore/Storage schrijven dicht, strook bovenaan, knop Abonnement nu stoppen. Nog te deployen en live te testen.
      Niet elke knop is verborgen (+ Opdracht, slepen, Instellingen): daar weigert de server met een duidelijke melding.
- [ ] **H12 fase 3** — betalen: Mollie of automatische incasso (zie Incasso instellen), facturen downloaden in de app,
      mail 14 dagen voordat de gegevens van een gestopt abonnement worden verwijderd.

## Klein / security-hardening
- [x] **Werkbon list-query blijft bewust open** — besloten 22 september 2026. Het pompregister toont
      de werkbonhistorie van een pomp of object via queries op objectId/debId/skId/pompIds; die filteren
      niet op monteur. Bij een storing moet een monteur juist de volledige historie van een klant kunnen
      zien, dus een strengere list-regel zou functionaliteit kosten om een lek te dichten dat binnen het
      eigen bedrijf blijft. Cross-bedrijf en een gerichte get op een andermans bon blijven dicht.
      Ooit tóch afschermen: via een Cloud Function die de historie server-side samenvat, niet via de
      list-regel. Vastgelegd in de koptekst van `firestore.rules`.
- [x] **Verzuim optie D — AFGEROND op 28 september 2026.** Gevoelig deel afgeschermd voor
      volledige AVG-dekking. Gekozen aanpak: niet het hele record afschermen (de planning, het
      dashboard, de route en vier rapportagepagina's lezen verzuim om te tonen dát iemand er niet
      is — blokkeren breekt die), maar alléén de vrije tekst. `omschrijving` en `notitie` gaan naar
      `flow8/verzuimDetail/{bedrijfId}/{verzuimId}`. Die tak hangt bewust **buiten**
      `flow8/bedrijven`: daar staat één breed `.read` dat cascadeert en in RTDB niet meer in te
      trekken is. `type` blijft zichtbaar (besloten met Thomas) omdat de planningbadge hem toont.
      - [x] **1. Claim `vzInzage`** — gedeployd. Achteraf niet nodig gebleken (zie 2), maar
        onschadelijk: geen rule gebruikt hem. Eventueel later bruikbaar aan de Firestore-kant.
      - [x] **2. RTDB-rules** — gedeployd. **Leunt bewust NIET op de claim** maar leest het
        inzagerecht rechtstreeks: rol `admin`, of `rollen/{rol}/rechten/verzuim/inzageAlle === true`.
        Reden: de Rules Playground draagt **geen custom claims**, dus elke claim-rule is daar
        ontestbaar (bewezen met een controletest op de bestaande `vzRecht`-rule — ook rood voor een
        admin). Bijvangst: het intrekken van het I-vinkje werkt nu direct in plaats van pas na een
        tokenrefresh, en app en rules delen één bron van waarheid met `magVerzuimInzageAlle()`.
        Vier Playground-tests groen: admin lezen/schrijven mag, monteur lezen/schrijven niet.
      - [x] **3. App om** — 28 september 2026. `verzuimDetailPad()`, `verzuimTekst()` (met terugval
        op de oude velden in het record, zodat niet-gemigreerde records blijven werken) en
        `laadVerzuimDetail()` (laadt niets zonder inzagerecht). Formulier toont de tekstvelden
        alleen aan wie ze mag zien — anders zou iemand blind bestaande tekst leegschrijven.
        Opslaan, zoekfilter, rij, zijpaneel, export en verwijderen om. Export schreef `v.reden` weg,
        een veld dat niet bestaat, dus die kolom was altijd leeg — nu de echte omschrijving.
      - [x] **4. Migratie — NIET gebouwd, bleek onnodig.** Van de acht bestaande registraties had er
        precies één een omschrijving en notitie, van een medewerker die al uit dienst is. Die twee
        velden zijn met de hand uit het record gehaald; het record blijft staan (conform de eerdere
        beslissing van 13 september om verzuimrecords van verwijderde medewerkers te bewaren).
        Een automatische migratie bouwen voor nul records zou ballast zijn die bij elke start van de
        app langs de verzuimlijst loopt. De terugval in `verzuimTekst()` blijft staan en vangt een
        eventueel oud record alsnog op; bewerken-en-opslaan verhuist het dan vanzelf.
      - [x] **Stale status gecontroleerd** — dat ene record stond nog op `status: actief` zonder
        hersteldatum. Nagelopen: dat heeft nergens effect. Het verzuimoverzicht filtert op
        `_medBestaat`, het dashboard op `_medInDienst`, en de rapportage telt per actieve
        medewerker. Bevestigt de beslissing van 13 september: ze tellen nergens meer mee.
      - [ ] **Later mogelijk**: eigen dossier. Nu ziet een medewerker met `E` zijn eigen verzuim
        zónder de vrije tekst. Wil je dat wél, dan moet `medId` mee in de detail-node en de rule
        naast inzage ook het eigen record toestaan.
- [x] **E-mailadressen vastgezet (rechtenverhoging)** — gevonden en opgelost op 21 september 2026.
      Een gebruiker mocht zijn eigen profiel-e-mail wijzigen, en elk actief lid dat van een medewerker;
      `zetGebruikersClaim` leidt de medId van dat adres af, dus daarmee kon een monteur de medId van
      een collega krijgen (verlof/overuren namens die collega, diens werkbonnen met het eigen-recht).
      Opgelost in de `.write`-regels, niet in `.validate`: validate draait niet bij een verwijdering, dus
      wissen-en-opnieuw-zetten zou het gat openhouden. Daarom mag `admin` alles, mag een ander actief lid
      een medewerker aanmaken en wijzigen zolang het e-mailveld gelijk blijft, en mag alleen een admin een
      medewerkerrecord verwijderen (anders: verwijderen + opnieuw aanmaken onder hetzelfde id).
      Getest in de Rules Playground, zes scenario's: eigen e-mail wijzigen, medewerker-e-mail wijzigen en
      medewerker verwijderen als monteur = geweigerd; eigen naam wijzigen, telefoonnummer van een
      medewerker wijzigen en e-mail wijzigen als admin = toegestaan.
- [x] **RTDB `$overig` afgepeld — 28 september 2026, gedeployd.** Zes sleutels uit `$overig` gehaald
      en elk achter het recht gezet dat de app er feitelijk voor gebruikt, rechtstreeks uit de
      rollenmatrix gelezen (geen claims — zie de verzuim-sessie: die zijn in de Playground ontestbaar):
      `medewerkersArchief` en `mailTemplates` → admin · `agenda` → agenda-`S` · `storingsdienst` →
      storingsdienst-`S` · `verlofMutaties` → verlof-`S` **of** overuren-`S` · `mailLog` →
      **append-only** (iedereen mag toevoegen, alleen admin mag wijzigen of verwijderen).
      Zes Playground-tests groen, inclusief één die bewijst dat `opdrachten` open blijft.
      **Bewust open gelaten**, elk met een achtergrondroute of een schrijver uit een andere module:
      - `opdrachten` — de monteur schrijft erin bij het afronden van een werkbon
        ([flow8-v2.html:4585](flow8-v2.html:4585)) en het kaartoverzicht schrijft gevonden coördinaten
        terug (regel ~26124), dus iedereen die de kaart opent schrijft.
      - `serviceklanten` — diezelfde afrond-route werkt de laatste beurtdatum bij.
      - `wp_pompen` / `pr_objecten` — het opslaan van een debiteur registreert een pomp
        ([flow8-v2.html:11414](flow8-v2.html:11414)), dus administratie en verkoop schrijven hier met
        hún debiteuren-recht. Register-`S` eisen zou debiteurenbeheer breken.
      - `mailLog` kon om dezelfde reden niet achter klantmails-`S`: de werkbonmail loopt via
        `_wbVerstuurMail` → `openMailVerzendModal` → `logVerzondenMail`, en de monteur heeft géén
        klantmails-recht. Vandaar append-only in plaats van een module-recht.
      - `notificaties` — je schrijft per definitie in de lijst van een ánder.
      - `meta` — administratief, o.a. de jaarlijkse verlofbijschrijving.
      **`$overig` blijft staan als vangnet.** Op weigeren zetten zou elke nieuwe sleutel die we later
      toevoegen stilletjes breken. Prijs: een nieuwe gevoelige sleutel staat standaard open — bij het
      toevoegen van een sleutel dus bewust beslissen of hij een eigen regel nodig heeft.
- [x] **Eigen aanvraag intrekken — 28 september 2026, rules gedeployd.** Een `eigen`-gebruiker kon
      zijn eigen aanvraag wél bewerken maar niet intrekken: de eigenaarscontrole stond hard op
      `newData`, en die bestaat bij een verwijdering niet. Nu geldt: elke kant die bestaat moet van
      mij zijn én op `aangevraagd` staan — dat dekt aanmaken, bewerken én intrekken in één vorm, en
      sluit het overzetten van een record naar of van een collega uit. Voor overuren, onkosten en
      verlof. **Hiermee is een echte bug weg:** het onkostenpaneel toonde de eigenaar al een
      Verwijderen-knop, maar de rule weigerde hem — en `dbRemove` faalt gerúisloos, dus de post
      verdween uit de lijst en stond er na herladen weer. Maandenlang onzichtbaar.
      Ook toegevoegd: `( newData.exists() || data.exists() )`. Zonder dat slaagde een delete op een
      leeg pad, wat op zich onschadelijk is maar de Playground-tests onbetrouwbaar maakte — een
      typefout in een sleutel gaf groen. Dat is precies één keer misgegaan tijdens het testen.
      Zeven tests groen: eigen aanvraag intrekken ✓, getekende aanvraag ✗, andermans aanvraag ✗,
      leeg pad ✗.
- [x] **Verlof bewerkbaar + intrekken-knoppen — 28 september 2026.** De rules stonden het al toe,
      de app bood het niet aan. Drie dingen gedaan:
      1. **`dbRemove` meldt nu een fout.** Faalde hiervoor geruisloos (alleen een logregel), terwijl
         de app het record al uit zijn lijst had gehaald — het leek dus gelukt tot de volgende keer
         laden. Nieuwe helper `_dbFoutTekst()` vertaalt de fout: bij PERMISSION_DENIED "Geen rechten
         om dit te verwijderen", anders "check je verbinding". Ook `dbSaveItem` gebruikt hem nu — die
         riep bij een geweigerde schrijfactie altijd "check je verbinding", wat precies de verkeerde
         kant op wijst.
      2. **Intrekken-knop** bij verlof (in de rij) en overuren (in het paneel), voor de eigenaar
         zolang de status `aangevraagd` is, met een bevestigingsvraag. Bij onkosten stond hij er al.
      3. **Verlof bewerkbaar.** `openVerlofModal(voorMedId, bestaandId)` leest een bestaande aanvraag
         in (datums, type, hele dag of tijdstip, opmerking) en `submitVerlof(bestaandId)` werkt die bij
         in plaats van een nieuwe aan te maken. Titel en knop worden "Verlofaanvraag wijzigen" /
         "Opslaan", en er gaat géén nieuwe-aanvraag-melding uit bij een wijziging.
      **Saldo bleek geen risico:** het verlofsaldo wordt pas bij goedkeuren afgeboekt (`keurVerlof`),
      dus een aanvraag met status `aangevraagd` heeft nog geen saldo-effect. Wijzigen kan daarom geen
      dubbele af- of terugboeking veroorzaken. Twee vangnetten die op status controleren, in
      `openVerlofModal` én `submitVerlof`, zodat een andere route er ook niet omheen kan.
      De zin in `CLAUDE.md` over bewerkbaar zolang `aangevraagd` klopt hiermee alsnog — niets te
      corrigeren, de bouw heeft de documentatie ingehaald.
- [x] **Lokale staat na een mislukte verwijdering — 29 september 2026.** De aanroeper haalt het
      record uit `APP[key]` vóór `dbRemove`; mislukte dat, dan bleef de rij uit beeld tot je
      herlaadde. `dbRemove` laadt nu bij een fout die ene sleutel opnieuw in en tekent de huidige
      pagina met `toonPagina(APP.activePage)`. Generiek opgelost in plaats van op tien aanroepplekken.
      **Ook nodig voor sleutels mét listener** (`opdrachten`, `medewerkers`, `agenda`): die herstellen
      juist níet vanzelf, want de listener vuurt alleen bij een serverwijziging — en die is er bij een
      geweigerde verwijdering nooit geweest.
- [ ] **Per-veld rechten op `opdrachten` en `serviceklanten` — BEWUST UITGESTELD, 30 september 2026.**
      Niet doen tot er een aanleiding is. De afweging, zodat dit niet opnieuw naïef wordt opgepakt:
      - **De rechtenmatrix regelt het al.** Een monteur heeft geen `S` op Planning en geen `S` op
        Serviceklanten, en de app houdt zich daaraan — het opdrachtformulier met klant, adres en
        datum zit achter dat recht. Een rule zou alleen de database zelf op slot doen, voor iemand
        die bewust om de app heen werkt via de browserconsole. Binnen zijn eigen bedrijf.
      - **Het breekt echt werk.** "Nieuwe werkbon" (`_wbNieuweBonDialoog`, flow8-v2.html ~2955) zit
        **niet** achter een recht en maakt een volledig opdrachtrecord aan, mét `klantNaam`, `adres`,
        `postcode`, `plaats`, `datum` en `monteurId`. In de code staat er letterlijk bij dat het adres
        "volgt maar aanpasbaar blijft". Had ik die velden op slot gezet, dan kon een monteur geen
        werkbon meer aanmaken. Gevonden door Thomas, en binnen twee minuten zoeken bevestigd — wat
        aangeeft dat er meer van zulke routes zullen zijn.
      - **Op te lossen** door onderscheid te maken tussen aanmaken (alles mag) en wijzigen (alleen
        `status`, `werkbonId`, `notitie`, `actietype` en de geocode-velden). Maar elke gemiste route
        breekt stil in het veld, en dat weegt zwaarder dan het gat dat het dicht.
      - **Dan wél oppakken:** bij een tweede klant, of zodra iemand naar de beveiliging vraagt. Kies
        dan een korte lijst velden die níet gewijzigd mogen worden (klant, adres, datum, toewijzing)
        in plaats van een lijst die wél mag — een deny-list breekt niet als de app later een nieuw
        veld gaat schrijven, een allow-list wel.
- [x] **Claim-rules omgezet en voor het eerst getest — 28 september 2026, gedeployd.** `overuren`,
      `onkosten`, `verlof` en `verzuim` leunden op `auth.token.ouRecht/okRecht/vlRecht/vzRecht` en
      waren daarmee ontestbaar: de Rules Playground draagt geen custom claims, dus ook een admin werd
      daar geweigerd. Nu een rechtstreekse opzoeking in de rollenmatrix, **1-op-1 vertaald zonder
      gedragswijziging** — bewust in twee fasen, zodat een afwijking niet aan vertaling én reparatie
      tegelijk kon liggen.
      - **`auth.token.medId` vervangen door dezelfde afleiding die de Cloud Function doet:** van het
        `medId` in het record naar `medewerkers/{medId}/email`, vergeleken (lowercase, met
        `isString()`-guards) met `gebruikers/{uid}/email`. Veilig omdát het e-mailveld op
        21 september 2026 is vastgezet — precies omdat medId eruit wordt afgeleid.
      - **De voor de hand liggende route viel af:** `bedrijven/{bedrijfId}/gebruikers/{uid}/medId`
        wordt bij het inloggen gezet (flow8-v2.html ~6993), maar dat knooppunt is **admin-only
        schrijfbaar** — een monteur kan zijn eigen record daar niet eens aanmaken. Juist voor de
        gebruikers die we nodig hebben is dat veld dus onbetrouwbaar.
      - **Zes Playground-tests**, met een echte monteur-uid: eigen overuur/verlof indienen ✓,
        voor een collega schrijven ✗, buiten status `aangevraagd` schrijven ✗, verzuim ✗.
      - **Open vraag beantwoord: géén bug.** Een `eigen`-gebruiker kan zijn eigen aanvraag niet
        verwijderen (bij een delete bestaat `newData` niet, dus de eigenaarscontrole faalt). Dat
        leek strijdig met "bewerkbaar zolang de status aangevraagd is", maar dat gaat over
        *bewerken* — en dat kan wél. De verwijderknop zit in de app achter `magSchrijven('verlof')`
        respectievelijk `kanGoedkeuren`, dus een monteur krijgt hem nooit te zien. Regel en UI zijn
        het eens; er viel niets te repareren.
      - **De RTDB-rules gebruiken nu nul claims.** Firestore en Storage gebruiken nog wel
        `bedrijfId`, `actief`, `medId` en `rch.werkbonnen` — daar werken claims prima.
        `ouRecht`, `okRecht`, `vlRecht`, `vzRecht` en `vzInzage` zijn daarmee nergens meer in
        gebruik. Bewust laten staan als vangnet; opruimen kan als dit een paar weken goed draait.
- [x] **`mwRecht` — 29 september 2026, opgelost zónder claim.** Verwijderen van een medewerker kon
      alleen als admin: bij een verwijdering bestaat `newData` niet, dus beide andere takken vielen
      af. Nu een vierde tak: `data.exists() && !newData.exists() && medewerkers/schrijven === true`,
      rechtstreeks uit de rollenmatrix. Er is dus geen platte claim `mwRecht` nodig gebleken.
      **De e-mailpin bij wijzigen blijft staan** — die zit er sinds 21 september 2026 omdat `medId`
      uit het e-mailadres wordt afgeleid; zou schrijfrecht ineens álles mogen, dan was die fix weg
      voor administratie, de enige rol met `S`. Alleen de verwijder-tak is opengezet.
      Twee tests: monteur verwijdert een medewerker ✗, administratie ✓.
- [x] **Aanmaken van een medewerker afgeschermd — 29 september 2026.** De tak vroeg geen enkel recht,
      dus elk actief lid kon een medewerkerrecord aanmaken — ook met **andermans** e-mailadres. Omdat
      `medId` uit dat adres wordt afgeleid, was dat de laatste route naar iemand anders zijn identiteit;
      bij wijzigen was die op 21 september al dicht, bij aanmaken niet.
      **Niet simpelweg achter medewerkers-`S` gezet — dat zou onboarding breken.**
      `ensureMedewerkerProfiel()` draait bij élke start van de app (flow8-v2.html ~6151) en maakt het
      eigen profiel aan als er nog geen medewerker met dat e-mailadres bestaat. Zonder dat record is er
      geen `medId`, en dan kan iemand helemaal geen verlof, uren of onkosten indienen.
      Daarom niet "wie mag aanmaken" maar **"voor wie mag je aanmaken"**: voor jezelf mag altijd
      (e-mail gelijk aan `gebruikers/{uid}/email`, met `isString()`-guards en kleine letters), voor een
      ander alleen met medewerkers-`S`. Daarmee is het e-mailadres bij alle drie de handelingen het
      scharnierpunt. Vier tests: eigen profiel ✓, andermans e-mail ✗, zonder e-mailveld ✗,
      administratie voor een ander ✓.
- [x] **Werkbon-subcollecties** — opgelost op 22 september 2026: `get`, `list` én `write` op uren,
      foto's en documenten controleren nu de toewijzing van de bovenliggende bon. Dat kan hier wél bij een
      query, want het bon-id staat in het pad. Breekt niets: beide leesplekken in de app halen in dezelfde
      aanroep ook de bon zelf op (openWerkbonVanuitPlanning, genereerWerkbonPDF) en díé get was al streng.
      Het is dezelfde uitdrukking die bij `write` al live stond.
- [x] **Firebase-rules in de repo** — staan sinds 10 september 2026 in `flow8-functions/`.
- [x] **Rules gekoppeld aan `firebase.json`** — 21 september 2026: de live-rules opgehaald en
      vergeleken (RTDB via `firebase database:get "/.settings/rules"`, Firestore en Storage uit de
      Console). Alle drie identiek aan de repo, daarna gekoppeld. **De repo is nu de bron** — rules
      niet meer in de Console wijzigen, want een deploy overschrijft ze.
- [x] **`zetGebruikersClaim`: live-versie geverifieerd** — 21 september 2026: de live functie geeft
      alle negen v5-velden terug (bedrijfId, rol, actief, medId, rch, ouRecht, okRecht, vlRecht,
      vzRecht), dus gelijk aan de repo. Daarna gericht opnieuw gedeployd om dat vast te zetten.
- [x] **`verstuurMail`: controleert `actief`** — 16 september 2026, gedeployd op 16 september.
- [x] **`verstuurMail`: bedrijfsgegevens server-side** — 16 september 2026, gedeployd: gelezen uit
      `flow8/bedrijven/{bedrijfId}/instellingen/bedrijf` i.p.v. de payload. De app stuurde het blok daarna
      nog wel mee; dat is op 23 september 2026 uit `verstuurMailDirect` gehaald.
- [x] **Commentaar `index.js` regel 4** — rechtgezet op 13 september 2026 (`flow8/bedrijven/{bedrijfId}/mailLog`).

## Config / verificatie (niet puur code)
- [x] **Mail-logo oogt klein** — oorzaak (13 september 2026): het logobestand was een vierkant met veel
      witruimte en een grijs randje. Opgelost met automatisch bijsnijden bij het uploaden.
- [x] **Logo-Storage-URL publiek leesbaar** — gecontroleerd op 13 september 2026: de download-URL
      laadt zonder in te loggen (HTTP 200).

## Optioneel
- [x] **Mail fase 2, stap 1 — 29 september 2026, gedeployd en getest.** De huisstijlkleur loopt nu
      door de hele mail in plaats van alleen de header: gegevensblok met accentrand links, bolletjes,
      links en footer. Vier tinten server-side afgeleid van de accentkleur, want e-mail kent geen
      CSS-kleurfuncties. `_tekstOpWit()` donkert een lichte huisstijlkleur af tot hij leesbaar is als
      letterkleur — tegenhanger van `_leesbareTekst()`. Randgevallen nagerekend van donkerblauw tot
      fel geel; bij de standaardkleur verandert er praktisch niets.
      Geen afbeeldingen gebruikt, dus werkt gegarandeerd in Outlook. Het gegevensblok blijft
      gestapeld — dat was een bewuste keuze voor lange waarden.
      **Blokherkenning aangescherpt:** een blok begint pas vanaf twee opeenvolgende regels, en
      `https`/`mailto`/`tel`/`ftp` worden nooit een label. Daarmee zijn `Let op: ...` en
      `Bel ons op: ...` weer gewone zinnen in plaats van gegevensrijen. Negen gevallen getest tegen
      de echte `_bodyNaarHtml`; die test ving een oneindige lus af die de preview niet had getoond.
- [x] **Live preview in de template-editor — 29 september 2026.** Stond niet op de lijst; kwam uit
      een vergelijking met Outsmart. `verstuurMail` kent een preview-modus die alleen de HTML
      teruggeeft, zodat de opmaak maar op één plek bestaat en de preview toont wat de klant krijgt.
- [ ] **Mail fase 2, stap 2 — iconen bij de gegevensrijen** — bewust uitgesteld tot stap 1 in de
      preview was beoordeeld. Vraag is of het nog nodig is nu de kleur erdoorheen loopt.
      Let op: in e-mail kan geen SVG (Outlook rendert dat niet), dus het moeten PNG's op een vaste
      publieke URL worden. Veel clients blokkeren afbeeldingen, dus ze mogen alleen decoratief zijn —
      het label moet de betekenis dragen. Brengt ook beheer mee: die bestanden moeten ergens
      permanent staan en gelden voor alle bedrijven.
- [ ] **PDF-preview iOS** — al opgelost via PDF.js; alleen heropenen als er nog iets hapert.
- [ ] **Marketing-site (Flow8.nl)** — CTA's koppelen, Contact functioneel (mailto/Formspree),
      Pages-deploy. Staat als `Flow8-website.html` in deze repo.

## Styling — afgerond
Fase 1 (tokens + typografie), 2 (componenten), 3 (details + licht thema), 4 (toegankelijkheid +
iconen 1.8 + radius-tokens). Volledig klaar. Zie `flow8-werklijst-fase2.md` voor details.

- [x] **Werkbon monteur: audit doorgevoerd** (2 november 2026) — aanraakvlakken ≥44px (was 17 van
      33 te klein, nu 0), statuslabel als tint met leesbare tekst, `--accent-t` voor blauwe tekst,
      sectiekoppen bedienbaar met toetsenbord (role/aria-expanded), e-mailveld `type=email` op 16px,
      resultaatkeuzes en "Checklist toevoegen" als echte knoppen, handtekening scherp op retina
      (canvas op apparaatpixels, max 2×), tekst min. 12px. Uurregel verwijderen vraagt nu om
      bevestiging, net als een foto. Detector: 16 → 9 meldingen (contrast en kleine tekst 0).
- [ ] **Werkbon: geneste kaarten** — de detector ziet nog 9 kaarten-in-kaarten (blokken binnen de
      inklapbare secties). Indelingskeuze, geen fout; pas oppakken bij een herindeling van de bon.
- [x] **Verlof, overuren, onkosten op de telefoon** (3 november 2026) — volgens
      `hr-mobiel-preview.html` (lokaal): kaarten i.p.v. tabellen tot 768px; monteur eigen lijst met
      Wijzigen/Intrekken op de kaart, beheerder eerst "Te beoordelen". Eerder die dag: bonfoto's
      verkleind, goedkeurknoppen voluit, bedragen met komma, count-up-animatie overal weg.
- [x] **Werkbonnenlijst: audit doorgevoerd** (3 november 2026) — volgens
      `werkbonnenlijst-preview.html` (lokaal): geen stipje meer, label alleen als het iets zegt
      (monteur ziet geen "Klaargezet"), openstaande bon van een eerdere dag krijgt een oranje kop
      "Te laat" en het label "Te laat", dagkoppen voluit met weekdag, archief nieuwste eerst met
      "Gisteren", datums in lokale tijd, tekst min. 12px, knoppen 44px, max. 760px breed op desktop.
      Vegen om te verwijderen opnieuw gebouwd met pointer events: werkt nu ook met de muis, opent
      niet meer tijdens verticaal scrollen, geen luisteraars meer die zich per render opstapelen.
      Kaarten met toetsenbord (Enter opent, Delete verwijdert). Verwijderen alleen voor wie schrijf-
      of eigen-recht op werkbonnen heeft, net als de Firestore-rules.
- [x] **Instellingen: eerlijke meldingen en toetsenbord** (3 november 2026) — 35 schrijfacties via `_instBevestig`: "opgeslagen" pas na bevestiging, anders "geen rechten" of "geen verbinding". Menu en inklapbare blokken als knoppen (toetsenbord, aria). `fg()` koppelt het label aan zijn veld (app-breed).
- [x] **Instellingen: wijzigingen bewaken, Rollen, telefoon** (3 november 2026) — volgens `instellingen-preview.html` (lokaal). Opslaan-tabs vragen bij wegklikken (tab, andere pagina, pagina sluiten) of het opgeslagen moet worden; oranje stip in het menu; uitgangswaarde via defaultValue/defaultChecked (`_instBasis`). Direct-opslaan-tabs zeggen dat. Rollen: letterknoppen, opslagbalk met aantal wijzigingen, kaarten per rol op de telefoon. Telefoon: menu als keuzeknop met lijst van onderen, tabellen als kaarten, knoppen 44px.
- [x] **Verzuim in uren** (4 november 2026) — `verzuimUren`/`verzuimUrenJaar`/`roosterUren`: gedeeltelijk ziek telt de zieke uren per roosterdag i.p.v. hele dagen; verzuimmodule, rapportage (Medewerkers, Verzuim, medewerkerpaneel, export) en verzuim% op roosteruren. Meldingen die het jaar in lopen tellen mee voor de dagen in dat jaar.
- [x] **Verzuim: vandaag meetellen** (4 november 2026) — `telWerkdagen` telt bij een lopende melding vandaag mee, gelijk aan `verzuimUren`. De 42-werkdagengrens voor langdurig wordt daardoor één dag eerder bereikt.
- [x] **Dashboard: gelijke kolommen** (4 november 2026) — kolommen 1:1 (was 1,7:1); blokken worden in de gekozen volgorde over de kortste kolom verdeeld (`_dashVerdeel`) i.p.v. vaste linker/rechterkolom. Let op: blokken die later laden (werkorders) kunnen de balans na het tekenen nog iets verschuiven.
- [x] **Telefoonkaarten medewerkers/verzuim/materialen/register + resterend verlof** (4 november 2026) — volgens `modules-mobiel-preview.html` (lokaal): kaarten tot 768px met de klasse van de tabelrij (bestaande klikafhandeling), medewerkers met bellen/mailen, verzuim gegroepeerd (ziek nu / hersteld) met Hersteld melden, register met klant bovenaan. Resterend verlof als "x dagen van y" (`_medVerlofOver`), rood alleen bij negatief saldo. De cijfertegels filteren (nog) niet; het blijven de bestaande filterknoppen.
- [x] **Planning: adres wijzigen** (4 november 2026) — volgorde en tijden blijven staan; nu vervalt naast de reistijd van de opdracht zelf ook die van de opdrachten erna op die dag (die ging uit van het oude adres), zodat de planning daar live rekent tot de volgende dagplanning.
- [x] **Rapportage opdrachten: dubbele grafiek weg** (4 november 2026) — "Aantal opdrachten per maand" verwijderd; per type per maand toont dezelfde totalen, open/afgehandeld staat in de tabel Per maand.
- [x] **Medewerkers, verzuim, materialen, register: audit punt 1** (4 november 2026) — placeholder "0/160 uur" weg, sorteren verlof in uren, `_matEuro` met duizendtal-punt, rijen/uitklapkoppen met toetsenbord, cijfertegels zonder handje (app-breed), contrast, register zonder dubbele velden. Preview kaarten op de telefoon volgt.
- [x] **Open aanvragen buiten de lijst** (4 november 2026) — verlof/overuren/onkosten: balk "staat niet in deze lijst (2027)" met knop Toon; de dashboardmelding telt alle jaren, de lijst alleen het gekozen jaar.
- [x] **Verwijderknoppen gelijktrekken** (4 november 2026) — alle 41 prullenbakken met alleen een icoon (plus HR-kaarten en rollen) via `.btn-wis`: rond, dun kader, rood icoon (`--red-t`), 32px / 44px op een aanraakscherm, met aria-label. De 16 potloodknoppen ernaast via `.btn-icoon` (zelfde vorm, grijs). Knoppen met tekst ("Verwijderen" onderaan panelen, "Verwijder selectie") bewust ongewijzigd.
- [x] **Meldingen: werking** (4 november 2026) — paneel op de telefoon zichtbaar (de bovenbalk knipte het af, al sinds de eerste versies; openen markeerde ze daarna als gelezen); niet meer alles automatisch gelezen na 2 s, knop "Alles gelezen"; melding aan de goedkeurder bij nieuwe overuren en onkosten (`notificeerGoedkeurders`, ook voor verlof); ontvangers op rechten (`_medMagModule`) i.p.v. rolnaam; geen dubbele escape in de verzuimtitel; storingsdienst-herinnering één keer per week (merker in gebruikers/<uid>/notifVerstuurd); meldingen ouder dan 60 dagen opgeruimd.
- [x] **Meldingen: paneel vernieuwen** (4 november 2026) — volgens `meldingen-preview.html` (lokaal): kop "Meldingen · n nieuw" met Alles gelezen, Vandaag/Eerder, tijden "2 min / 1 uur / gisteren / 31 okt", eigen icoon per soort (ook verzuim), ongelezen getint met stip (gelezen niet meer doorzichtig), kruisje altijd zichtbaar (36px/44px), Alles wissen onderaan met bevestiging, Escape sluit. Bel 34px, 44px op een aanraakscherm; op de telefoon vult het paneel het scherm.
- [x] **Storingsdienst, kaartoverzicht, klantmails, dagplanning** (4 november 2026) — audit doorgevoerd.
      Storingsdienst: wijzigen alleen met schrijfrecht (knoppen weg, vensters geblokkeerd; voorheen meldde
      de app "opgeslagen" terwijl de database weigerde), telefoonnummers als bel-link. Kaart: knop
      route-overzicht toonde SVG-code als tekst, legenda liep vast op een lege achternaam (`_locKortNaam`),
      klik-luisteraar stapelde zich op, paneelvlag na herbouw. Klantmails: tellers, lijst en versturen via één
      `_opdKlantEmail` (alleen serviceklant, géén terugval naar de debiteur: dat is vaak een factuuradres);
      maand in NL-tijd. Dagplanning: rood/paars/groen via tokens (contrast). Telefoon: eigen weergave voor
      alle drie volgens `vier-mobiel-preview.html` (lokaal) — weekkaarten met dagvakjes en belknop, mailkaarten
      per dag met selectiebalk, kaart tot de onderbalk met route-blad en één zoekveld Klant/Afstand.
      Instellingen op mobiel: menu valt niet meer achter de onderbalk.
- [x] **Zoeken** (4 november 2026) — audit doorgevoerd. Eerst: geen vastloper meer op een debiteurnummer dat als
      getal is opgeslagen (`.includes` op een getal), alleen modules waarvoor je rechten hebt (een monteur vond
      medewerkers en opende hun gegevens), toetsenbord direct op iPhone (focus zonder timeout), slimmer zoeken
      (`_gzNorm`/`_gzPast`: alle woorden, postcode met/zonder spatie, zonder accenten). Daarna volgens
      `zoeken-preview.html` (lokaal): werkbonnen (Firestore, pas bij eerste zoekactie, max. eens per 5 min),
      werkorders en register erbij; opdrachten uit elke periode (komend eerst, dan meest recent); markering,
      "Toon alle", pijltjes/Enter/Esc; op de telefoon schermvullend met Annuleer en filterchips. Een opdracht
      openen springt de planning naar die dag. Planning: zelfde zoekregels, en bij een zoekterm het blok
      "Buiten <periode>" (`_planBuitenHtml`) dat naar de dag springt en de opdracht opent.
- [x] **Desktop: één werkbalk en gelijke rijen** (4 november 2026) — volgens `desktop-werkbalk-preview.html` (lokaal).
      `.werkbalk` in 12 modules: zoekveld en knoppen 38px, zoekveld 300px links, periode ernaast (`_periodeNav`,
      SVG-pijlen; op de telefoon blijft de jaarkeuze op een eigen regel), rechts Kolommen · Export · ⋯ · hoofdknop.
      Menu "⋯" (`_meerMenu`) voor Import/Contracten (debiteuren), Jaarplanning/Datums invoeren (serviceklanten),
      Import (materialen), Jaar bijschrijven (verlof). Korte hoofdknoppen: + Medewerker/Debiteur/Pomp/Verlof/
      Overuren/Declaratie/Verzuim. Rijknoppen `.btn-rij` 32px (Hersteld, Langdurig, + Verzuim, Week, + Opdracht).
      Verzuim: vaste kolombreedtes per groep. Medewerkers: verlof in dagen met uren eronder, potlood weg (rijklik
      opent), dubbele lege actiecel weg. Ook: pagina bouwt opnieuw op bij de grens van 768px (gepusht).
- [x] **Werkbonnen en werkorders: werkbalk** (4 november 2026) — volgens `werkbon-werkorder-preview.html` (lokaal).
      Werkbonnen: zoekveld (bonnummer, klant, adres, postcode, monteur) en statusfilters met aantallen (Alle ·
      Klaargezet · Opgehaald · Te laat; "Klaargezet" niet voor wie alleen eigen bonnen ziet). Filteren gebeurt in
      de geladen lijst (`_wbFilterToepassen`), zonder nieuwe Firestore-reads. Desktop: Archief en + Werkbon met
      tekst, bonnummer op de kaart; telefoon: ronde icoonknoppen, filters als schuifrij, geen bonnummer.
      Werkorders: + Werkorder in de werkbalk onder de tabbladen (stond los erboven), rijknoppen 32px. Het potlood
      bleef: het is de enige plek om klant, deadline en details te wijzigen.
- [ ] **Dagplanning: aannames zichtbaar** — einde werkdag staat vast op 17:00, starttijd alleen 06:00–10:00,
      opdracht zonder duur telt als 1u30 zonder dat als schatting te tonen.
- [ ] **Dagplanning: toegankelijkheid** — volgorde alleen met slepen (geen toetsenbord); tijdsturingsknop
      heeft alleen een tooltip en een klein tikvlak.
- [ ] **Google Maps-sleutel beperken (Thomas)** — controleren in Google Cloud dat de browsersleutel alleen
      werkt op app.flow-8.nl en thomv-flow8.github.io.
- [ ] **Meldingen afschermen per medewerker (privacy/AVG)** — meldingen staan onder `flow8/bedrijven/{id}/notificaties/{medId}`, en de bedrijfsbrede `.read` laat elke actieve gebruiker ze via de database lezen (o.a. "X heeft zich ziek gemeld"). RTDB-rechten cascaderen, dus intrekken kan daar niet: verhuizen naar een eigen tak buiten `bedrijven` (zoals `verzuimDetail`) met `.read` alleen voor `auth.token.medId === $medId`, schrijven voor actieve gebruikers van het bedrijf. Bestaande meldingen meeverhuizen. Rules door Thomas te deployen.
- [ ] **Meldingen: account zonder medewerker** — zo'n account luistert op zijn uid, terwijl meldingen naar medewerker-id's gaan; komt alleen voor bij accounts die niet aan een medewerker gekoppeld zijn.
- [x] **Inlogscherm: meldingen, iPhone, geen standaardbedrijf** (4 november 2026) — duidelijke NL/EN-meldingen (`_loginFoutTekst`; `auth/invalid-credential` gaf "Firebase: Error (...)"), één melding voor fout wachtwoord én onbekend adres, fout weg bij typen, wachtwoord vergeten met bevestiging in het formulier, iPhone-uitleg "Zet op beginscherm", installatieknop ook als de prompt later komt, Debug log pas na 5x tikken op het versienummer. Nieuwe accounts krijgen geen bedrijf meer (was 'demo'); zonder bedrijf of zonder activering volgt een melding en uitloggen (platformbeheer uitgezonderd).
- [ ] **support@flow-8.nl** — de knop Support op het inlogscherm mailt hierheen; adres bestaat nog niet. Aanmaken zodra het maildomein er is (zie Resend-punt).
- [ ] **Wachtende accounts (zelf aangemeld) zichtbaar maken** — accounts die iemand zelf aanmaakt (bijv. via Google) staan alleen in `flow8/gebruikers/{uid}`, zonder bedrijf, en verschijnen niet in Instellingen → Gebruikers. Activeren gaat nu via de Firebase Console. Een overzicht voor platformbeheer vraagt een rules-aanpassing (`.read` op `flow8/gebruikers` voor platformbeheer, of een index van wachtende accounts).
- [ ] **Bonfoto's naar Firebase Storage** — staan nu (verkleind) als base64 in de RTDB-records van
      onkosten. Verhuizen raakt ook bestaande declaraties; eigen stap.
- [x] **Rapportage: getallen en kleuren** (3 november 2026) — alle bedragen/uren via `_nlGetal`/`_nlAantal`/`_nlEuro` (komma, duizendtal-punt); verlof overal in uren; export als echte getallen; tekstkleuren in de `-t`-tokens, sorteerkop app-breed `--accent-t`; vaste kleur per onkostencategorie; verloftypen weer in kleur (data staat als "Vakantie"/"ATV"); "uur opgenomen" in het medewerkerpaneel telt alleen goedgekeurd verlof. Bovenste regel vaste hoogte.
- [x] **Rapportage: grafieken en telefoon** (3 november 2026) — volgens `rapportage-preview.html` (lokaal): staven max. 32px breed (dashboard-weekgrafiek ook smaller), getal direct boven de staaf, maand aantikken toont de waarden in een vak eronder (vinger/toetsenbord), tekst min. 12px. Uren per maand: gewerkt als getallenrij, verlof/verzuim/overuren op eigen schaal. Nieuw: soort werk per monteur (tab Opdrachten). Telefoon: tabbladen in één scrollende rij, jaarknoppen 44px, tegels i.p.v. pillen, tabellen als kaarten (`_rapTabelKaarten`), grafieken onder elkaar.
- [x] **Instelbaar dashboard** (3 november 2026) — volgens `dashboard-preview.html` (lokaal, niet in
      git). Blokken aan/uit en in volgorde via "Indeling aanpassen", bewaard per gebruiker in
      `flow8/gebruikers/<uid>/dashboard` (geen regelwijziging nodig: `$overig` mag). Standaard per rol
      (monteur: mijn dag, mijn werkbonnen, agenda, mijn cijfers). Nieuw: werkbonnen, planning deze
      week (bezetting per monteur), werkorders per status, afgeronde opdrachten per week. Desktop in
      twee los stapelende kolommen, telefoon één kolom. Storingsdienst als regel bij de begroeting.
      Auditpunten opgelost: goedkeuringsmelding alleen voor wie mag goedkeuren (`magGoedkeuren`),
      "aanvraagen", doorzichtige afgeronde opdrachten, 44px, toetsenbord, gekleurde zijranden.
      Werkbon-cijfers komen uit de planningstatus (geen extra Firestore-reads).
- [x] **Planning op de telefoon** (2 november 2026) — eigen indeling tot 768px breed, volgens
      `planning-mobiel-preview.html` (lokaal, niet in git): werkbalk van twee rijen, monteurs als
      chips, zoeken/periode/status in een vel, lijst als kaarten per dag en monteur, dag als tijdlijn
      per monteur (of alle onder elkaar), week als dagstrook + dagen onder elkaar, "+ Opdracht" als
      zwevende knop. Desktop ongewijzigd; filterlogica van de lijst gedeeld (`_planLijstSelectie`).
      Nog niet op de telefoon: slepen om te verplaatsen (alleen desktop) en de kolomkeuze.
- [x] **Werkorders: audit doorgevoerd** (2 november 2026) — lijst en detail op 44px op een
      aanraakscherm, kop overlapt niet meer, deadline op mobiel altijd volledig (status onder de
      gegevens), hoge prioriteit als getinte nummerkolom i.p.v. rode zijrand, blokken en
      werkdocumenten met toetsenbord, `--accent-t`/`--red-t` voor tekst, labels min. 12px, onderbalk
      verborgen tijdens het invullen. Ook "Afronden zonder versturen" (wox) en de keuzerondjes in
      werkbon-checklists zijn nu 44px.

## Gevonden tijdens de verhuizing naar Cloud86 (1 november 2026)
- [ ] **Twee consolefouten bij het laden van de app** — bestonden al vóór de verhuizing en treden
      op beide adressen op (vergeleken op `thomv-flow8.github.io` én `app.flow-8.nl`, dus het ligt
      niet aan de hosting). Ze blokkeren niets zichtbaars, maar ze horen er niet:
      1. `_herstelPlan` (± regel 5414), aangeroepen vanuit `zetOfflineBanner`: *TypeError: Cannot
         read properties of undefined (reading 'length')*. Treedt op in een `.on('value')`-callback
         van de Realtime Database, dus Firebase vangt hem af en meldt hem als "Exception was thrown
         by user callback".
      2. Regel ± 32420: *TypeError: Cannot read properties of null (reading 'addEventListener')* in
         een `DOMContentLoaded`-handler — er wordt een element gezocht dat op dat moment (of op het
         inlogscherm) niet bestaat.

## Marketingsite opnieuw opgebouwd (1 november 2026)
De oude `Flow8-website.html` is een geëxporteerd Claude Artifact: een loader met een gzip-blob,
waarvan de React-bron niet in de repo zit en het artifact niet meer te vinden is. Daardoor viel
restylen af en is de site opnieuw opgezet in het eigen patroon: `site/` als bron,
`tools/bouw-site.js` naar `docs/site/`, met een controle op ontbrekende verwijzingen.
Richting C (licht) gekozen uit vijf varianten, naar het voorbeeld van raycast.com/keyboard en
usedropshot.com. Beeldmerk variant D (rechts gesloten liggende 8, geen maskerstip) in `merk/`.
Lettertypes Instrument Sans + Space Mono, zelf gehost — de huisletters uit CLAUDE.md, niet Geist.

- [ ] **Zeven secties ontbreken nog.** De oude site heeft er elf, de nieuwe vier plus contact.
      Nog te bouwen: Dashboard · Klanten & rapportage · Team · Werkbon op de telefoon ·
      Zonder overtypen aan de slag · Kostenberekening · Veelgestelde vragen.
      Twee daarvan beantwoorden vragen die de koper als eerste stelt (wat kost het, hoe begin ik),
      dus die wegen zwaarder dan de rest.
- [ ] **Telefoonnummer en mailadres nakijken.** Er staat nu 06-28702422 (het ViVo-nummer) en
      info@flow-8.nl (afgeleid uit het domein; er draait Strato-mail, maar of die mailbox bestaat
      is niet gecontroleerd).
- [ ] **`publiceer.js` omzetten** zodra de site af is: die bouwt `docs/site/` nu nog uit het oude
      `Flow8-website.html`, dus live is er niets veranderd.
- [ ] **Logo D ook in de app zetten** (`flow8-v2.html`, inlogscherm en zijbalk). Zolang dat niet
      gebeurt, toont elke productopname op de site een ander merk dan de navigatiebalk erboven.

**Bijgewerkt 2 november 2026:** de twee zwaarstwegende secties staan er — **Prijzen** met een
werkende rekenmodule (schuifregelaars, tarieven €9 basis en +€15 werkbonlicentie, geplafonneerd
op het aantal gebruikers) en **Vragen** als `<details>`-lijst zonder JavaScript. Beide teksten en
de rekenregels zijn overgenomen van de live site, dus de bedragen komen exact overeen.
Nog te bouwen: Dashboard · Klanten & rapportage · Team · Werkbon op de telefoon · Zonder
overtypen aan de slag.

**Bijgewerkt 2 november 2026, tweede ronde:** vier secties erbij — In het veld, Klanten &
rapportage, Team en Overstappen. Tien secties in totaal; teksten overgenomen van de live site.
Nieuwe uitsneden uit `rapportage.webp` (verdeling per opdrachttype, opdrachten per maand,
de tabrij met de teammodules) en `register.webp` (satellietbeeld met de installatie gespeld).
`tools/bouw-site.js` controleert sinds vandaag ook of de opgegeven afmetingen van elk beeld
kloppen met het bestand — dat was de fout die het hero-beeld eerder vier keer te hoog uitrekte.

- [ ] **De sectie "In het veld" heeft geen beeld.** Er is geen schone opname van de werkbon op
      telefoon. Nu opgelost met tekstlabels uit de bon zelf; een namaakscherm zou erger zijn.
      Dit is de enige sectie die echt om een nieuwe opname vraagt — en het is wel de helft van
      de belofte "de brug tussen planner en monteur".
- [ ] Geen sectie voor het **dashboard**: daar is ook geen opname van.


**Bijgewerkt 6 november 2026 — nieuwe site uit de 3D-preview.** `site/index.html` is vervangen door
de goedgekeurde preview (`site-3d-draai-preview.html`, lokaal, niet in git): de staande 3D-8 met de
reis van een opdracht, de lichtbundel in Huly-stijl, bento-blokken in alle lichte banden, het menu
met uitklapmenu en hamburgermenu, Inter Tight voor de koppen. Omgezet naar de strenge CSP van de site:
alle code in eigen bestanden (`vroeg.js`, `site.js`, `wereld.js`), three.js 0.160 zelf gehost in
`site/vendor/three/` (imports herschreven, geen import map), Inter Tight zelf gehost. Het contactformulier
gaat net als voorheen naar `demoAanvraag` (met lokaasveld). Getest met de CSP als meta-tag: geen blokkades.
`leven.js` wordt niet meer gebruikt, maar staat er nog voor een eventuele terugval.

- [x] **Inlogscherm in de app** in de nieuwe stijl (6 november 2026): lichtval op het inlogblok die over de
      randen vloeit, rookwolken en verloop zoals de hero, "Welkom terug" (NL/EN). De 8 is eruit (te druk); het
      logo staat in het blok zelf, zodat het niet wegvalt in de lichtbundel. Alle id's en de inlogcode zijn ongewijzigd.
      three.js (alleen het kernbestand) wordt pas op het inlogscherm geladen via jsdelivr; lukt dat niet,
      dan valt het terug op het oude deeltjeseffect. Stopt na het inloggen, pauzeert op telefoons tijdens typen.
- [ ] **Inlogscherm op een echte iPhone nalopen** en één keer echt inloggen (kon lokaal niet).
- [x] **Eén apparaat per gebruiker** (6 november 2026): bij een bewuste inlog claimt het apparaat
      `flow8/sessies/{uid}`; een ander apparaat met hetzelfde account logt dan uit met een melding op het
      inlogscherm. Herladen claimt niet (anders zouden twee apparaten elkaar steeds afwisselen). Tabbladen
      in dezelfde browser delen een apparaat-id. Platformbeheer is uitgezonderd. Zolang de rules niet zijn
      gedeployed, werkt de app gewoon door zonder deze controle.
- [x] **Rules voor `sessies` gedeployed** (6 november 2026, door Thomas).
- [x] **Eén apparaat per gebruiker getest** (6 november 2026, werkt): inloggen op de computer, daarna op de iPhone met hetzelfde
      account; de computer moet uitloggen met de melding. Ook: herladen op de iPhone mag niet uitloggen.
- [x] **Dashboard-indeling door te slepen** (6 november 2026): "Indeling aanpassen" zet het dashboard in een
      bewerkstand; blokken slepen naar links of rechts (muis direct, telefoon vasthouden of het greepje),
      verbergen met het oog-icoon, "Blokken kiezen" voor aan/uit. Pijltjestoetsen op het greepje werken
      ook. De kolom per blok staat in `gebruikers/{uid}/dashboardRechts`; zonder die keuze verdeelt het
      dashboard de blokken nog automatisch.
- [x] **Dashboard slepen getest** (6 november 2026, werkt).
- [ ] **Licht thema van de nieuwe site nalopen** (alleen het donkere thema is getest).
- [ ] **Bij een volgende wijziging aan de site:** die gebeurt voortaan in `site/` zelf, niet meer in de preview.

**Bijgewerkt 6 november 2026 — kabelbundel-hero en nagebouwde app-schermen.** De hero is nu een liggende 8
als bundel kabels met trage pulsen; de camera reist erdoorheen langs de vier stations (Kantoor, Monteur,
Werkplaats, Klant) en eindigt langs de kabel bij de lichtstraal eronder, die vast in het midden staat
(wolkenwas bovenin, donker naar licht). Acht app-schermen zijn in code nagebouwd met verzonnen gegevens, in
plaats van schermafbeeldingen (AVG): weekplanning, kaart met routes, agenda en storingsdienst, rapportage,
jaarplanning (spreiden van onderhoud), medewerkers, debiteuren en materialen.

- [x] **Site liep op de iPhone halverwege vast en herlaadde** (opgelost 6 november 2026, getest door Thomas).
      Oorzaak: Safari liep vol in het grafisch geheugen. Op telefoons staan nu uit: glas-effecten
      (backdrop-filter), vervaging op lichtwolken, het diepte-effect bij scrollen, animaties buiten beeld; secties
      buiten beeld worden niet getekend (content-visibility) en de 3D stopt zodra hij uit beeld is.
      **Les:** nieuwe effecten op de site eerst op een echte iPhone proberen; blur/backdrop-filter/3D-kanteling
      op grote vlakken kost daar per element een eigen geheugenlaag.
- [x] **Site opgedeeld in pagina's** (6 november 2026): Home (hero + reis + modules), /product/, /prijzen/,
      /overstappen/, /vragen/, /contact/. Opbouw in `site/`: elke pagina een eigen map met index.html; menu,
      footer en de gemeenschappelijke kop staan één keer in `site/_delen/` (in de pagina: `<!-- deel:naam -->`;
      `{{w}}` = pad naar de wortel, `data-pagina` = huidige pagina in het menu). De stijl staat in `site/stijl.css`.
      Oude links als flow-8.nl/#prijzen sturen door naar de nieuwe pagina (vroeg.js).
- [ ] **Back-ups controleren in Firebase** (Thomas): staan er automatische back-ups aan voor de Realtime Database,
      Firestore en Storage? In de app-code zit alleen een handmatige export (Instellingen). De zin "dagelijkse back-ups"
      gaat van de site af zodra de uitgebreide pagina's live gaan, en komt pas terug als het klopt.
- [x] **Import voor installaties en medewerkers** (7 november 2026): knop Importeren in het register en bij Medewerkers,
      via de gedeelde `_excelImport` (kolommen koppelen, voorbeeld, overgeslagen rijen). Installaties koppelen op
      debiteurnummer, bestaand serienummer wordt bijgewerkt. Medewerkers: alleen het record (geen inlog), herkend op
      e-mail of naam; verlofsaldo alleen bij nieuwe medewerkers.
- [ ] **Imports testen in de echte app** (Thomas) met een klein testbestand, daarna de site bijwerken: op /overstappen/ en
      /vragen/ staat nu dat alleen debiteuren, contracten en artikelen via Excel gaan.
- [ ] **Incasso instellen** (Thomas): betalen via automatische incasso, per maand of per jaar. Licenties aanpassen
      bij een maandabonnement per maand, bij een jaarabonnement per jaar (zie ook H12 credits/licenties).
- [ ] **Resend: regio controleren** (Thomas): wordt mail in de EU of in de VS verwerkt, en is er een verwerkersovereenkomst met Resend? Daarna de privacyverklaring (/privacy/) en Bijlage C van de verwerkersovereenkomst aanvullen.
- [x] **Privacyverklaring** op /privacy/ (6 november 2026), gelinkt in de footer en onder het contactformulier. Bewaartermijn aanvragen: twaalf maanden na het laatste contact.
- [ ] **Verwerkersovereenkomst** (AVG art. 28): Flow 8 is verwerker van persoonsgegevens van klanten. Concept
      concept staat klaar (6 november 2026): https://claude.ai/artifact/EbSMEvBR53SLFVhDFk8cxw — eerst de open
      punten onderaan invullen, dan laten nakijken door een jurist. Daarna de vraag erover terug op /vragen/.
- [x] **Sitemap en robots.txt** (2 december 2026): robots.txt in `site/`, sitemap.xml maakt `tools/bouw-site.js` zelf
      uit de pagina's (noindex overgeslagen). Onderdeel van de audit (squirrelscan 53/F → 92/A).
- [ ] **Google Search Console** (Thomas): flow-8.nl aanmelden en `https://flow-8.nl/sitemap.xml` indienen.
- [ ] **Sociale accounts aanmaken** (Thomas, binnenkort): LinkedIn-bedrijfspagina, Instagram, Facebook. De social-set
      staat klaar in `beeldbron/social/` (profielfoto 1080, LinkedIn-omslag 1128×191, Facebook-omslag 1640×624, met
      LEESMIJ). Daarna (Claude): links in de footer als SVG-iconen met aria-label, en de profiel-URL's als `sameAs` in de
      Organization-gegevens (JSON-LD in `site/index.html`). Linkvoorbeeld testen: WhatsApp met `?v=2`, LinkedIn Post Inspector.
- [x] ~~Kabelbundel-hero op een echte iPhone nalopen~~ — vervallen: de hero is sinds 13 december 2026 een video.

**Bijgewerkt 13 december 2026 — motion-animaties, grafiekstijl app, audit homepage (13/20 → 17/20).**
- [x] **App: nieuwe grafiekstijl** (19a787f, 6d8d0fc): dunne ringen met verloop, staven met spoor en verloop, grote
      cijfers; ook Uren per maand, Soort werk per monteur en Verlof saldo. Door Thomas goedgekeurd in de app.
- [x] **Hero en slotbeeld als motion-animatie** (cfaec45, 7f0cf72): echte appschermen in apparaten met lichtlijn,
      bron `beeldbron/hero-mg/` (niet in git). Telefoon: eigen blok boven de kop (hero) en staand 4:5 (slot).
- [x] **Audit homepage** (impeccable): pauzeknop bij beide animaties en hero-tekst leesbaar op 821–1366 px (406ea93);
      menu past op 821–1180 px en geen video bij "minder beweging" (b71bf89); footerlinks 44 px op touch en nieuwe
      opnames rapportage/dashboard met de nieuwe grafieken (5a242d0); video's 38–44% lichter, `--zacht2` licht
      #636979 (4,5:1), nieuw deelbeeld uit de hero met `?v=2` (3593e0c).
- [ ] **Hero, slotbeeld en menu op een echte iPhone nalopen** (Thomas): Safari, pauzeknop, telefoonblok bovenaan,
      vloeiendheid van de lus, en een deellink in WhatsApp (nieuw deelbeeld). Getest is alleen in Chromium.
- [ ] **Optioneel voor 18/20:** losse kleurwaarden in `site/stijl.css` (o.a. hero `#f4f6fb`/`#07080d`, `#6d7384` in
      `.hub-chips`, `.ov-gegevens dt`) omzetten naar de variabelen. Let op: die staan op witte vlakken binnen donkere
      pagina's, dus `var(--zacht2)` zou daar de donkere waarde pakken.
- [ ] **Overige schermafbeeldingen nalopen** op oude grafieken: alleen rapportage en dashboard zijn vernieuwd.
