// Zo vroeg mogelijk: laat de CSS weten dat JavaScript draait.
document.documentElement.classList.add('js');

// Oude links naar een kopje op de ene lange pagina (flow-8.nl/#prijzen) naar de nieuwe pagina sturen.
// Alleen op de homepage: op de andere pagina's betekent een anker gewoon een plek op die pagina.
(function () {
  var naar = { dashboard: 'product/planning/', kaart: 'product/planning/', klanten: 'product/klanten/', register: 'product/klanten/', team: 'product/team/',
    prijzen: 'prijzen/', overstappen: 'overstappen/', faq: 'vragen/', contact: 'contact/' }[location.hash.slice(1)];
  if (naar && !/\/(product|prijzen|overstappen|vragen|contact)\//.test(location.pathname)) location.replace(naar);
})();

// De vroegere productpagina was één lange pagina met kopjes (product/#planning). Die kopjes
// staan nu elk op een eigen themapagina; stuur oude links daarheen.
(function () {
  if (!/\/product\/(index\.html)?$/.test(location.pathname) || !location.hash) return;
  var naar = { dashboard: 'planning', planning: 'planning', kaart: 'planning', werkbonnen: 'werkbonnen', werkorders: 'werkplaats',
    klanten: 'klanten', klantmails: 'klanten', register: 'klanten', storingsdienst: 'team', rapportage: 'team', team: 'team' }[location.hash.slice(1)];
  if (naar) location.replace(naar + '/');
})();
