// Flow 8 · 'Volg één opdracht': vier schermen uit de app die één keer afspelen als ze in beeld komen.
// Sjablonen staan als <template id="vk-t-…"> in index.html, de opmaak in volg/volg.css.
(function(){
  var rust = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Elk scherm krijgt een eigen shadow root met het sjabloon en volg.css.
  var kaarten = [].map.call(document.querySelectorAll('.vk-scherm[data-soort]'), function(host){
    var t = document.getElementById('vk-t-' + host.dataset.soort);
    if (!t || !host.attachShadow) return null;
    var om = document.createElement('div'); om.className = 'omhul'; om.appendChild(t.content.cloneNode(true));
    host.attachShadow({ mode: 'open' }).appendChild(om);
    var k = om.querySelector('.kaart'), link = om.querySelector('link');
    k.dataset.soort = host.dataset.soort;
    k._klaar = new Promise(function(r){ if (!link) return r(); link.addEventListener('load', r); link.addEventListener('error', r); });
    return k;
  }).filter(Boolean);
  if (!kaarten.length) return;

  // Toestel schalen zodat het helemaal in de kaart past.
  var MAAT = { toestel: [390, 844], laptop: [1460, 862], tablet: [1224, 864] };
  var FOCUS = { laptop: 518, tablet: 640 };   // x in het toestel waarop een smalle kaart inzoomt
  function schaal(k){
    var W = k.clientWidth, H = k.clientHeight, smal = W < 480;   // smalle kaart (telefoon): toestel in het midden
    k.parentNode.classList.toggle('smal', smal);
    var el = k.querySelector('.toestel, .laptop, .tablet'), m = MAAT[el.className.split(' ')[0]], s;
    if (el.classList.contains('toestel')) s = smal ? Math.min((H - 84 - 96) / m[1], W * .62 / m[0]) : Math.min(H * .74 / m[1], W * .42 / m[0]);
    else if (smal) { s = Math.min(W * 1.65 / m[0], (H - 86 - 96) / m[1]); el.style.setProperty("--l", (W / 2 - FOCUS[el.className.split(" ")[0]] * s).toFixed(1) + "px"); }
    else s = Math.min(W * .9 / m[0], (H - 104 - 100) / m[1]);
    el.style.setProperty('--s', s.toFixed(4));
  }
  var ro = new ResizeObserver(function(es){ es.forEach(function(e){ schaal(e.target); }); });

  function $(k, sel){ return k.querySelector(sel); }
  function toast(k, tekst, blijft){
    var t = $(k, '[data-toast]'); if (!t) return;
    t.querySelector('span').textContent = tekst; t.classList.add('aan');
    if (!blijft) k._t.push(setTimeout(function(){ t.classList.remove('aan'); }, 1300));
  }
  function druk(k, sel){
    var b = typeof sel === 'string' ? $(k, '[data-knop="' + sel + '"]') : sel; b.classList.add('druk');
    k._t.push(setTimeout(function(){ b.classList.remove('druk'); }, 220));
  }
  // Positie van een element binnen het app-scherm (vóór de zoom; de zoom schaalt mee).
  function plek(el, app){
    var x = 0, y = 0, e = el;
    while (e && e !== app) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  function muisNaar(k, el, dx, dy){
    var app = $(k, '[data-zoom]'), p = plek(el, app), m = $(k, '[data-muis]');
    m.style.setProperty('--mx', (p.x + p.w * (dx == null ? .5 : dx)) + 'px');
    m.style.setProperty('--my', (p.y + p.h * (dy == null ? .5 : dy)) + 'px');
  }
  function klik(k){ var m = $(k, '[data-muis]'); m.classList.add('klik'); k._t.push(setTimeout(function(){ m.classList.remove('klik'); }, 150)); }
  function zoomNaar(k, el, schaalfactor){
    var app = $(k, '[data-zoom]'), p = plek(el, app);
    app.style.setProperty('--zx', (p.x + p.w / 2) + 'px'); app.style.setProperty('--zy', (p.y + p.h / 2) + 'px');
    app.style.setProperty('--zs', schaalfactor); k.classList.add('zoom');
  }

  // Weekplanning (fictieve gegevens), opgebouwd zoals Planning › Week in de app.
  var TYPE = { servicebeurt:['Servicebeurt','#4f6ef5'], storing:['Storing','#ef4444'], installatie:['Installatie','#10b981'], werkopname:['Werkopname','#8b5cf6'], reparatie:['Reparatie','#f59e0b'] };
  var STATUS = { ingepland:['Ingepland','#4f6ef5'], klaargezet:['Klaargezet','#6b7694'] };
  var WEEK = [
    { n:'Daan Mulder', i:'DM', kl:'#4f6ef5', u:'24/40', p:60, d:[
      [['10:00','Fam. de Wit','servicebeurt','ingepland','ster'],['13:30','VvE Lindehof','installatie','ingepland']],
      [['09:00','Gemeente Zwolle','servicebeurt','ingepland']], [['08:30','Camping De Vecht','storing','ingepland']], [], [['10:30','Dhr. Kok','werkopname','ingepland']] ] },
    { n:'Kees de Boer', i:'KB', kl:'#10b981', u:'31/40', p:78, d:[
      [['08:30','Hotel Wijhe','servicebeurt','klaargezet']], [['11:00','Fam. Smit','reparatie','ingepland']], [], [['09:00','Sportpark Oost','installatie','ingepland']], [['13:00','Bakkerij Ploeg','servicebeurt','ingepland']] ] },
    { n:'Ruud Jansen', i:'RJ', kl:'#f59e0b', u:'18/40', p:45, d:[
      [['09:00','Zorgcentrum Ida','storing','klaargezet','spoed']], [], [['13:30','Fam. Bosman','servicebeurt','ingepland']], [['10:00','Garage Hendriks','installatie','ingepland']], [] ] },
    { n:'Lotte Visser', i:'LV', kl:'#8b5cf6', u:'27/40', p:68, d:[
      [], [['08:00','Basisschool Vlinder','servicebeurt','ingepland']], [['10:30','Fam. Arends','werkopname','ingepland']], [], [['08:30','Waterschap Drenthe','installatie','ingepland']] ] }
  ];
  var DAGEN = [['MA','30-11-2026','5 opdrachten',1],['DI','01-12-2026','3 opdrachten'],['WO','02-12-2026','3 opdrachten'],['DO','03-12-2026','2 opdrachten'],['VR','04-12-2026','3 opdrachten']];
  function bouwWeek(el){
    var h = '<div class="wk-h m">Monteur</div>';
    DAGEN.forEach(function(d){ h += '<div class="wk-h' + (d[3] ? ' nu' : '') + '">' + d[0] + '<b>' + d[1] + '</b>' + d[2] + '</div>'; });
    WEEK.forEach(function(m){
      h += '<div class="wk-m"><span class="wk-mn"><span class="av" style="background:' + m.kl + '">' + m.i + '</span>' + m.n + '</span><span class="wk-uur"><i><b style="width:' + m.p + '%"></b></i>' + m.u + ' u</span></div>';
      m.d.forEach(function(dag, di){
        h += '<div class="wk-c' + (di === 0 ? ' nu' : '') + '">';
        dag.forEach(function(o){
          var t = TYPE[o[2]], s = STATUS[o[3]];
          h += '<div class="wk-kaart' + (o[4] ? ' ' + o[4] : '') + '" style="--wk-kl:' + t[1] + ';--wk-bg:' + t[1] + '22"><div class="wk-kop"><span class="wk-tijd">' + o[0] + '</span><span class="wk-status"><i style="background:' + s[1] + '"></i><span>' + s[0] + '</span></span></div><div class="wk-naam">' + o[1] + '</div><div class="wk-type">' + t[0] + '</div></div>';
        });
        h += '</div>';
      });
    });
    el.innerHTML = h;
  }

  var soorten = {
    kantoor: {
      init: function(k){ bouwWeek($(k, '[data-week]')); },
      reset: function(k){
        var st = $(k, '.ster .wk-status'); st.querySelector('i').style.background = '#4f6ef5'; st.querySelector('span').textContent = 'Ingepland';
        $(k, '[data-opm-klaar]').classList.remove('hover');
        var m = $(k, '[data-muis]'); m.style.removeProperty('--mx'); m.style.removeProperty('--my');
      },
      klaar: function(k){
        var st = $(k, '.ster .wk-status'); st.querySelector('i').style.background = '#6b7694'; st.querySelector('span').textContent = 'Klaargezet';
      },
      eind: function(k){ k.classList.add('k-nieuw'); this.klaar(k); k.dataset.fase = '5'; toast(k, 'Status: Klaargezet', true); },
      speel: function(k, na){
        var self = this, ster = $(k, '.ster'), opm = $(k, '[data-opm]'), app = $(k, '[data-zoom]');
        na(500, function(){ k.classList.add('k-nieuw'); });
        na(1400, function(){ zoomNaar(k, ster.parentNode, 1.9); });
        na(1700, function(){ k.classList.add('muis-aan'); muisNaar(k, ster, .55, .45); });
        na(2800, function(){
          klik(k); var p = plek(ster, app);
          opm.style.setProperty('--ox', (p.x + p.w * .55 + 4) + 'px'); opm.style.setProperty('--oy', (p.y + p.h * .45 + 4) + 'px');
          k.classList.add('menu-open');
        });
        na(3400, function(){ muisNaar(k, $(k, '[data-opm-klaar]'), .35, .5); });
        na(4150, function(){ $(k, '[data-opm-klaar]').classList.add('hover'); });
        na(4500, function(){ klik(k); });
        na(4650, function(){ k.classList.remove('menu-open'); self.klaar(k); k.dataset.fase = '5'; toast(k, 'Status: Klaargezet', true); });
        na(5900, function(){ k.classList.remove('zoom', 'muis-aan'); });
      }
    },
    monteur: {
      reset: function(k){
        var vg = $(k, '[data-vg]'); vg.textContent = '18/22'; vg.classList.remove('klaar');
        var sec = 41 * 60 + 8, klok = $(k, '[data-klok]');
        var zet = function(){ klok.textContent = '00:' + String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); };
        zet(); if (k._speelt) k._klok = setInterval(function(){ sec++; zet(); }, 1000);   // klok loopt pas tijdens het afspelen
      },
      eind: function(k){
        var vg = $(k, '[data-vg]'); vg.textContent = '22/22'; vg.classList.add('klaar');
        k.classList.add('p2-in', 'getekend'); k.dataset.fase = '5';
        toast(k, 'Werkbon afgerond en verzonden', true);
      },
      speel: function(k, na){
        var vg = $(k, '[data-vg]');
        [19, 20, 21, 22].forEach(function(n, i){ na(600 + i * 260, function(){ vg.textContent = n + '/22'; if (n === 22) vg.classList.add('klaar'); }); });
        na(2000, function(){ druk(k, 'ondertekenen'); });
        na(2250, function(){ k.classList.add('p2-in'); });
        na(3300, function(){ druk(k, 'handtekening'); });
        na(3500, function(){ k.classList.add('teken-open'); });
        na(3850, function(){ k.offsetWidth; k.classList.add('tekent'); });
        na(5350, function(){ druk(k, 'opslaan'); });
        na(5550, function(){ k.classList.remove('teken-open'); k.classList.add('getekend'); toast(k, 'Handtekening opgeslagen'); });
        na(7100, function(){ druk(k, 'versturen'); k.dataset.fase = '4'; });
        na(7500, function(){ k.dataset.fase = '5'; toast(k, 'Werkbon afgerond en verzonden', true); });
      }
    },
    klant: {
      reset: function(k){ $(k, '[data-scroll]').style.translate = '0 0'; },
      scrolAfstand: function(k){ return Math.max(0, $(k, '[data-scroll]').offsetHeight - (844 - 22 - 98)); },
      eind: function(k){
        k.classList.add('m-in', 'mail-open'); k.dataset.fase = '5';
        $(k, '[data-scroll]').style.translate = '0 ' + (-this.scrolAfstand(k)) + 'px';
      },
      speel: function(k, na){
        var self = this;
        na(700, function(){ k.classList.add('m-in'); k.dataset.fase = '4'; });
        na(2300, function(){ druk(k, 'melding'); });
        na(2550, function(){ k.classList.add('mail-open'); k.dataset.fase = '0'; });
        na(3600, function(){ $(k, '[data-scroll]').style.translate = '0 ' + (-self.scrolAfstand(k)) + 'px'; });
        na(5000, function(){ k.dataset.fase = '5'; });
      }
    },
    werkplaats: {
      reset: function(k){
        $(k, '[data-typ]').textContent = ''; $(k, '[data-typ2]').textContent = '';
        var kies = $(k, '[data-kies]'); kies.textContent = 'Kies'; kies.parentNode.classList.remove('gekozen');
        $(k, '[data-wo-pil]').textContent = 'In reparatie'; $(k, '[data-opt]').classList.remove('hover');
        var m = $(k, '[data-muis]'); m.style.removeProperty('--mx'); m.style.removeProperty('--my');
      },
      vul: function(k){
        var t = $(k, '[data-typ]'); t.textContent = t.dataset.typ;
        var t2 = $(k, '[data-typ2]'); t2.textContent = t2.dataset.typ2;
        var kies = $(k, '[data-kies]'); kies.textContent = 'Geen lekkage'; kies.parentNode.classList.add('gekozen');
      },
      eind: function(k){
        this.vul(k); k.classList.add('blok-klaar', 'getest'); $(k, '[data-wo-pil]').textContent = 'Getest';
        k.dataset.fase = '5'; toast(k, 'Status bijgewerkt', true);
      },
      speel: function(k, na){
        var t = $(k, '[data-typ]'), tekst = t.dataset.typ, main = $(k, '.wo-main');
        na(500, function(){ zoomNaar(k, $(k, '.wo-fase'), 1.45); $(k, '.app').style.setProperty('--zy', (plek($(k, '.wo-fase'), $(k, '.app')).y + 120) + 'px'); });
        na(1300, function(){ k.classList.add('typt'); });
        for (var i = 1; i <= tekst.length; i++) (function(n){ na(1400 + n * 30, function(){ t.textContent = tekst.slice(0, n); }); })(i);
        var t2 = $(k, '[data-typ2]');
        na(3100, function(){ k.classList.remove('typt'); t2.textContent = '2'; });
        na(3250, function(){ t2.textContent = '2,'; });
        na(3400, function(){ t2.textContent = '2,4'; });
        na(3500, function(){ k.classList.add('muis-aan'); muisNaar(k, $(k, '.kies'), .5, .5); });
        na(4300, function(){ klik(k); druk(k, $(k, '.kies')); var kies = $(k, '[data-kies]'); kies.textContent = 'Geen lekkage'; kies.parentNode.classList.add('gekozen'); });
        na(4800, function(){ muisNaar(k, $(k, '[data-knop="blok"]'), .5, .5); });
        na(5600, function(){ klik(k); druk(k, 'blok'); });
        na(5800, function(){ k.classList.add('blok-klaar'); });
        na(6500, function(){ k.classList.remove('zoom'); muisNaar(k, $(k, '[data-knop="wijzigen"]'), .5, .5); });
        na(7500, function(){ klik(k); druk(k, 'wijzigen'); });
        na(7700, function(){ k.classList.add('dlg-open'); muisNaar(k, $(k, '[data-opt]'), .3, .5); });
        na(8500, function(){ $(k, '[data-opt]').classList.add('hover'); klik(k); });
        na(8750, function(){ k.classList.remove('dlg-open'); k.classList.add('getest'); $(k, '[data-wo-pil]').textContent = 'Getest'; k.dataset.fase = '5'; toast(k, 'Status bijgewerkt', true); });
        na(9600, function(){ k.classList.remove('muis-aan'); });
      }
    }
  };

  function reset(k){
    (k._t || []).forEach(clearTimeout); clearInterval(k._klok); k._t = [];
    k.className = 'kaart' + (k.classList.contains('breed') ? ' breed' : ''); k.dataset.fase = '0';
    var t = $(k, '[data-toast]'); if (t) t.classList.remove('aan');
    soorten[k.dataset.soort].reset(k);
  }
  function speel(k){
    k._speelt = true; reset(k); k.classList.add('speelt');
    var eind = 0;
    soorten[k.dataset.soort].speel(k, function(ms, f){ eind = Math.max(eind, ms); k._t.push(setTimeout(f, ms)); });
    k._t.push(setTimeout(function(){ k._speelt = false; }, eind + 400));
  }
  kaarten.forEach(function(k){ var s = soorten[k.dataset.soort]; if (s.init) s.init(k); schaal(k); ro.observe(k); reset(k); });
  // Met een muis: afspelen bij hover (of toetsenbordfocus); de eindstand blijft staan en een volgende hover
  // speelt opnieuw. Zonder hover (telefoon, tablet): één keer afspelen zodra de kaart voor de helft in beeld is.
  // Bij "minder beweging": meteen de eindstand, zonder animatie.
  var hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { io.unobserve(e.target); e.target._klaar.then(function(){ schaal(e.target); speel(e.target); }); } });
  }, { threshold: .5 });
  kaarten.forEach(function(k){
    if (rust) { k._klaar.then(function(){ schaal(k); soorten[k.dataset.soort].eind(k); }); return; }
    if (!hover) { io.observe(k); return; }
    var kaart = k.getRootNode().host.closest('.volg-kaart');
    var start = function(){ if (!k._speelt) k._klaar.then(function(){ schaal(k); speel(k); }); };
    kaart.addEventListener('mouseenter', start);
    kaart.addEventListener('focus', start);
  });
})();
