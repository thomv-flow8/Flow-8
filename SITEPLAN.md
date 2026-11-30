# Siteplan flow-8.nl

Vastgesteld met Thomas op 30-11-2026. Dit is de leidraad voor het bouwen van de marketingsite (`site/`).
Wijkt een pagina hiervan af, dan passen we eerst dit plan aan.

## Doelgroep

| Bezoeker | Wil weten | Overtuigd door |
|---|---|---|
| Eigenaar / directeur (installatie- en servicebedrijf, ±3–40 man) | Lost dit mijn rommel op? Wat kost het? Is overstappen gedoe? | Herkenning, duidelijke prijs, "in twee weken live" |
| Planner / kantoor | Sneller dan Excel of whiteboard? | Echte planningsschermen, route, status in één klik |
| Monteur (beïnvloeder) | Makkelijk op mijn telefoon? | Echte werkbon op de telefoon, weinig tikken |

## Uitstraling

- Gebouwd vanuit de praktijk: door iemand uit de installatiebranche, niet door een softwarefabriek.
- Rust en overzicht: één plek in plaats van tien lijstjes.
- Nuchter Nederlands, echt en eerlijk: echte schermen, heldere prijs, data in de EU, altijd exporteren.

## Home — één verhaal in zeven blokken

1. **Hero**: belofte, de 3D-rit, "Demo aanvragen" en vier vertrouwenspunten.
2. **Herkenning** ("Klinkt dit bekend?"): de pijn in vier korte regels, zonder nagemaakte mini-schermpjes.
3. **Volg één opdracht**: de vier app-kaarten (kernbewijs, blijft).
4. **En de rest van je bedrijf**: compact raster van de modules, elk met een link naar zijn verdieping.
5. **Waarom Flow 8**: gebouwd in de praktijk, je spreekt de bouwer, data in de EU, export, elke telefoon.
   De werkgever van Thomas wordt niet genoemd. Hier is plek gereserveerd voor een klantverhaal/quote (er is er nog geen).
6. **Prijs en overstap**: "vanaf … per maand" en "in twee weken live", met links naar beide pagina's.
7. **Slot**: demo aanvragen.

## Verdiepingen

- `/product/` wordt een hub met tegels naar vijf themapagina's:
  - **Planning**: planning, route, kaart, dashboard
  - **Werkbonnen**: monteur, telefoon, handtekening, pdf
  - **Werkplaats**: werkorders met fasen
  - **Klanten en service**: klanten, contracten, onderhoud, register, klantmails
  - **Team**: uren, verlof, onkosten, storingsdienst, rapportage
- `/prijzen/`, `/overstappen/`, `/vragen/` en `/contact/` blijven. Ze krijgen dezelfde opbouw en beeldtaal.
- Later, voor vindbaarheid: branchepagina's (pompen, cv/warmtepomp, elektra, airco).

## Vaste regels

- Alleen echte app-schermen; geen nagemaakte mini-schermpjes meer.
- 3D alleen in de hero.
- Statussen en fasen letterlijk zoals in de app (werkplaats: Binnenkomst → Diagnose → … → Afgehandeld).
- Elke pagina eindigt met dezelfde demo-knop.
- Bouwen pagina voor pagina, telkens eerst als preview.

## Hero-render

In `beeldbron/3d/planning-iso.blend` (backup `planning-iso-v2-backup.blend`) is al aangepast:

- de deur staat tussen de ramen;
- de werkplaats toont de fasen uit de app;
- de pompput bij de monteur is weg.

De nieuwe render (±2,5 uur) draait pas als home verder staat.
