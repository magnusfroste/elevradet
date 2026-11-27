/* Elevrådet – app.js */
(function () {
  'use strict';

  var P = { papper:'#FBF7EF', papper2:'#F4EDDF', bläck:'#2E2A26', accent:'#1F6FB2',
            accentLjus:'#D9E8F4', guld:'#F2B01E', grön:'#3E8E5A', röd:'#C4453C',
            kotte:'#A9693C', kotteMörk:'#7E4B27' };

  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, ljud: true, lage: 'start', lista: [] };

  var fragEl = document.getElementById('fraga');
  var forslagBox = document.getElementById('forslag');
  var klassBox = document.getElementById('klass');
  var klassRad = document.getElementById('klassRad');
  var ticker = document.getElementById('ticker');
  var svarText = document.getElementById('svarText');
  var valBox = document.getElementById('val');
  var knapp = document.getElementById('knapp');
  var hud = document.getElementById('hud');
  var spel = document.getElementById('spel');
  var startskarm = document.getElementById('startskarm');
  var ruta = document.getElementById('ruta');
  var rutaText = document.getElementById('rutaText');
  var rutaSiffra = document.getElementById('rutaSiffra');
  var prickar = document.getElementById('prickar');
  var stjarnText = document.getElementById('stjarnText');
  var nivaKnapp = document.getElementById('nivaKnapp');
  var timers = [];

  function spår(ev, data) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, data); } catch (e) {}
  }
  function sen(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function rensaTimers() { timers.forEach(clearTimeout); timers = []; }

  /* ---------------- ljud ---------------- */
  var ac = null;
  function blip(frekvens, längd, typ) {
    if (!S.ljud) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || 'sine';
      o.frequency.value = frekvens;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.14, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (längd || 0.16));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (längd || 0.16) + 0.02);
    } catch (e) {}
  }

  function tala(text) {
    if (!S.ljud || !text) return;
    try { if (window.__rost && window.__rost(text)) return; } catch (e) {}
    try {
      if ('speechSynthesis' in window) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'sv-SE'; u.rate = 0.96; u.pitch = 1.03;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  /* ---------------- Kotten ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'glad') {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53.5" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="68.5" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M54 63 q8 9 16 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M32 88 q-12 -8 -14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M88 88 q12 -8 14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'orolig') {
      ögaV = '<circle cx="52" cy="53" r="7" fill="#fff"/><circle cx="54" cy="54" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="53" r="7" fill="#fff"/><circle cx="68" cy="54" r="3.4" fill="#2E2A26"/>';
      mun = '<ellipse cx="61" cy="66" rx="4.5" ry="5" fill="#2E2A26" opacity=".8"/>';
      armar = '<path d="M34 92 q-10 4 -12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 4 12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  /* ---------------- ikoner (ritade i kod, inga bildfiler) ---------------- */
  var IKON = {
    skog: '<rect x="33" y="44" width="10" height="20" rx="2" fill="#8A5A32"/>' +
          '<path d="M38 10 L56 40 H20 Z" fill="#3E8E5A"/><path d="M38 26 L54 52 H22 Z" fill="#4FA36B"/>',
    bad: '<path d="M10 30 q9 -8 18 0 t18 0 t18 0" stroke="#1F6FB2" stroke-width="5" fill="none" stroke-linecap="round"/>' +
         '<path d="M10 46 q9 -8 18 0 t18 0 t18 0" stroke="#4C93CC" stroke-width="5" fill="none" stroke-linecap="round"/>' +
         '<path d="M10 62 q9 -8 18 0 t18 0 t18 0" stroke="#1F6FB2" stroke-width="5" fill="none" stroke-linecap="round"/>',
    film: '<rect x="10" y="18" width="56" height="40" rx="5" fill="#2E2A26"/>' +
          '<circle cx="19" cy="27" r="4" fill="#FBF7EF"/><circle cx="19" cy="49" r="4" fill="#FBF7EF"/>' +
          '<circle cx="57" cy="27" r="4" fill="#FBF7EF"/><circle cx="57" cy="49" r="4" fill="#FBF7EF"/>' +
          '<path d="M31 30 L48 38 L31 46 Z" fill="#F2B01E"/>',
    inne: '<rect x="14" y="34" width="48" height="32" rx="4" fill="#E8DCC6"/>' +
          '<path d="M38 12 L64 34 H12 Z" fill="#C4453C"/><rect x="32" y="46" width="12" height="20" rx="2" fill="#8A5A32"/>',
    ute: '<rect x="10" y="36" width="34" height="30" rx="4" fill="#E8DCC6"/>' +
         '<path d="M27 16 L48 36 H6 Z" fill="#1F6FB2"/><rect x="21" y="46" width="12" height="20" rx="2" fill="#8A5A32"/>' +
         '<circle cx="56" cy="52" r="12" fill="#3E8E5A"/>',
    matsal: '<circle cx="34" cy="38" r="21" fill="#fff" stroke="#C9BEA8" stroke-width="3"/>' +
            '<circle cx="34" cy="38" r="11" fill="#F2B01E"/>' +
            '<path d="M60 18 v40 M66 18 v40" stroke="#8A8F96" stroke-width="4" stroke-linecap="round"/>',
    bok: '<rect x="10" y="20" width="24" height="38" rx="3" fill="#1F6FB2"/>' +
         '<rect x="38" y="20" width="24" height="38" rx="3" fill="#4C93CC"/>' +
         '<path d="M20 28 h6 M20 36 h6 M48 28 h6 M48 36 h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    boll: '<circle cx="38" cy="38" r="22" fill="#F2B01E"/>' +
          '<path d="M38 16 v44 M16 38 h44" stroke="#C4453C" stroke-width="3"/>' +
          '<circle cx="38" cy="38" r="8" fill="#C4453C"/>',
    blomma: '<circle cx="38" cy="22" r="9" fill="#E27AA0"/><circle cx="24" cy="34" r="9" fill="#E27AA0"/>' +
            '<circle cx="52" cy="34" r="9" fill="#E27AA0"/><circle cx="28" cy="50" r="9" fill="#E27AA0"/>' +
            '<circle cx="48" cy="50" r="9" fill="#E27AA0"/><circle cx="38" cy="38" r="7" fill="#F2B01E"/>' +
            '<path d="M38 56 v12" stroke="#3E8E5A" stroke-width="4" stroke-linecap="round"/>',
    kalender: '<rect x="10" y="18" width="56" height="44" rx="5" fill="#fff" stroke="#C9BEA8" stroke-width="3"/>' +
              '<rect x="10" y="18" width="56" height="13" rx="5" fill="#1F6FB2"/>' +
              '<circle cx="26" cy="44" r="4" fill="#1F6FB2"/><circle cx="40" cy="44" r="4" fill="#1F6FB2"/>' +
              '<circle cx="54" cy="44" r="4" fill="#1F6FB2"/>',
    troja: '<path d="M26 18 L14 26 L20 36 L26 32 V60 H50 V32 L56 36 L62 26 L50 18 Q44 26 38 26 Q32 26 26 18 Z" fill="#4C93CC"/>',
    person: '<circle cx="38" cy="26" r="12" fill="#A9693C"/>' +
            '<path d="M18 62 q0 -18 20 -18 t20 18 Z" fill="#1F6FB2"/>',
    klocka: '<circle cx="38" cy="38" r="22" fill="#fff" stroke="#2E2A26" stroke-width="3"/>' +
            '<path d="M38 24 v14 l10 7" stroke="#C4453C" stroke-width="4" fill="none" stroke-linecap="round"/>',
    cykel: '<circle cx="22" cy="48" r="12" fill="none" stroke="#2E2A26" stroke-width="3"/>' +
           '<circle cx="54" cy="48" r="12" fill="none" stroke="#2E2A26" stroke-width="3"/>' +
           '<path d="M22 48 L34 30 H46 L54 48 M34 30 L44 48" stroke="#1F6FB2" stroke-width="3" fill="none" stroke-linecap="round"/>'
  };

  function ikonSVG(namn) {
    return '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + (IKON[namn] || '') + '</svg>';
  }

  var HÅR = ['#2E2A26', '#8A5A32', '#C4453C', '#3E8E5A', '#1F6FB2', '#7E4B27'];
  function väljarSVG(i) {
    var hud = ['#F6D5BE', '#E8B894', '#C98D63', '#F6D5BE', '#DDA57C', '#E8B894'][i % 6];
    var hår = HÅR[i % HÅR.length];
    var frisyr = i % 3;
    var topp = frisyr === 0
      ? '<path d="M14 30 q0 -18 12 -18 q12 0 12 18 Z" fill="' + hår + '"/>'
      : frisyr === 1
        ? '<path d="M12 30 q2 -20 14 -20 q12 0 14 20 Z" fill="' + hår + '"/><circle cx="12" cy="26" r="4" fill="' + hår + '"/><circle cx="40" cy="26" r="4" fill="' + hår + '"/>'
        : '<path d="M14 32 q-2 -22 12 -22 q14 0 12 22 Z" fill="' + hår + '"/><rect x="24" y="8" width="6" height="8" rx="3" fill="' + hår + '"/>';
    return '<svg viewBox="0 0 52 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="26" cy="24" r="14" fill="' + hud + '"/>' + topp +
      '<circle cx="21" cy="24" r="2" fill="#2E2A26"/><circle cx="31" cy="24" r="2" fill="#2E2A26"/>' +
      '<path d="M21 30 q5 5 10 0" stroke="#2E2A26" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<path d="M8 56 q0 -16 18 -16 t18 16 Z" fill="' + ['#1F6FB2','#3E8E5A','#C4453C','#F2B01E','#7E4B27','#4C93CC'][i % 6] + '"/>' +
      '</svg>';
  }

  /* ---------------- spelflöde ---------------- */
  function nivaLista(n) { return (window.ELEV.NIVAN[n] || []).slice(); }

  function ritaPrickar() {
    var n = S.lista.length;
    var html = '';
    for (var i = 0; i < n; i++) {
      html += '<i class="' + (i < S.idx ? 'klar' : (i === S.idx ? 'nu' : '')) + '"></i>';
    }
    prickar.innerHTML = html;
  }

  function visaUppgift() {
    rensaTimers();
    var d = S.lista[S.idx];
    S.fel = 0;
    S.lage = 'fraga';
    fragEl.textContent = d.fraga;
    svarText.textContent = '';
    svarText.className = '';
    klassBox.hidden = true;
    ticker.textContent = '';
    valBox.innerHTML = '';
    knapp.hidden = false;
    knapp.textContent = 'Rösta';
    ritaPrickar();

    forslagBox.innerHTML = d.forslag.map(function (f, i) {
      return '<div class="forslag" data-i="' + i + '">' + ikonSVG(f.ikon) +
        '<div class="namn">' + f.namn + '</div>' +
        '<div class="roster" data-r="' + i + '"></div></div>';
    }).join('');

    klassRad.innerHTML = d.roster.map(function (r, i) {
      return '<div class="väljare" data-v="' + i + '">' + väljarSVG(i) + '<span>' + r.namn + '</span></div>';
    }).join('');

    tala(d.fraga);
  }

  function rösta() {
    if (S.lage !== 'fraga') return;
    var d = S.lista[S.idx];
    S.lage = 'roster';
    knapp.hidden = true;
    klassBox.hidden = false;
    blip(520, 0.12, 'triangle');
    var antal = d.roster.length;
    var räknat = {};
    d.forslag.forEach(function (_, i) { räknat[i] = 0; });

    d.roster.forEach(function (r, i) {
      sen(function () {
        var väljare = klassRad.querySelector('[data-v="' + i + '"]');
        Array.prototype.forEach.call(klassRad.children, function (b) { b.classList.remove('säger'); });
        if (väljare) väljare.classList.add('säger');
        ticker.textContent = r.linje;
        tala(r.linje);
        blip(660 + i * 40, 0.1, 'sine');
        räknat[r.val]++;
        var rad = forslagBox.querySelector('[data-r="' + r.val + '"]');
        if (rad) {
          var dots = '';
          for (var k = 0; k < räknat[r.val]; k++) dots += '<i></i>';
          rad.innerHTML = dots + '<b>' + räknat[r.val] + '</b>';
          rad.classList.add('syns');
        }
      }, 450 + i * 780);
    });

    sen(function () {
      if (S.lage !== 'roster') return;
      Array.prototype.forEach.call(klassRad.children, function (b) { b.classList.remove('säger'); b.classList.add('röstat'); });
      ticker.textContent = '';
      S.lage = 'svar';
      fragEl.textContent = d.fraga2;
      svarText.className = 'info';
      svarText.textContent = 'Tryck på det som blir beslutet.';
      valBox.innerHTML = d.svar.map(function (s, i) {
        return '<button class="svarskort" type="button" data-s="' + i + '">' + s.text + '</button>';
      }).join('');
      Array.prototype.forEach.call(valBox.children, function (b, i) {
        b.addEventListener('click', function () { svara(i); });
      });
      tala(d.fraga2);
    }, 450 + antal * 780 + 500);
  }

  var TIPS = {
    1: 'Läs av rösterna igen. Den som har flest röster vinner.',
    2: 'Räkna rösterna. Är det lika många på två förslag?',
    3: 'Tänk efter: får man rösta om precis allt?'
  };

  function svara(i) {
    if (S.lage !== 'svar') return;
    var d = S.lista[S.idx];
    var kort = valBox.querySelector('[data-s="' + i + '"]');
    if (!kort) return;
    if (d.svar[i].ratt) {
      S.lage = 'rätt';
      kort.classList.add('ratt');
      S.stjarnor++;
      stjarnText.textContent = S.stjarnor;
      blip(880, 0.16); sen(function () { blip(1180, 0.2); }, 110);
      svarText.className = '';
      svarText.textContent = d.regel;
      tala(d.regel);
      // visa vilket förslag som fick flest röster
      var max = -1, maxI = -1;
      d.forslag.forEach(function (_, j) {
        var n = d.roster.filter(function (r) { return r.val === j; }).length;
        if (n > max) { max = n; maxI = j; }
      });
      var vinn = forslagBox.querySelector('[data-i="' + maxI + '"]');
      if (vinn) vinn.classList.add('vinnare');
      knapp.hidden = false;
      knapp.textContent = 'Nästa';
    } else {
      S.fel++;
      kort.classList.add('fel', 'skaka');
      sen(function () { kort.classList.remove('skaka'); }, 400);
      svarText.className = 'fel';
      svarText.textContent = TIPS[S.niva];
      tala(TIPS[S.niva]);
      blip(220, 0.22, 'triangle');
      spår('hint');
      if (S.fel >= 2) {
        var rätt = d.svar.findIndex(function (s) { return s.ratt; });
        var rk = valBox.querySelector('[data-s="' + rätt + '"]');
        if (rk) rk.classList.add('puls');
      }
    }
  }

  function nästa() {
    if (S.lage === 'rätt') {
      S.idx++;
      if (S.idx >= S.lista.length) { klarNiva(); return; }
      visaUppgift();
    } else if (S.lage === 'fraga') {
      rösta();
    }
  }

  function klarNiva() {
    rensaTimers();
    S.lage = 'ruta';
    var sista = S.niva >= 3;
    rutaText.textContent = sista ? 'Alla beslut klara!' : 'Nivå ' + S.niva + ' klar!';
    rutaSiffra.textContent = '★ ' + S.stjarnor;
    ruta.hidden = false;
    blip(660, 0.14); sen(function () { blip(880, 0.14); }, 140);
    sen(function () { blip(1100, 0.24); }, 290);
    tala(sista ? 'Alla beslut klara! Nu vet du hur en omröstning går till.'
               : 'Nivå ' + S.niva + ' klar. ' + S.stjarnor + (S.stjarnor === 1 ? ' stjärna!' : ' stjärnor!'));
    spår('round_done', Math.round((S.stjarnor / S.lista.length) * 100));
    spår('level', S.niva);
    if (!sista) document.getElementById('rutaKnapp').dataset.nästa = '1';
    else delete document.getElementById('rutaKnapp').dataset.nästa;
  }

  function startaNiva(n) {
    rensaTimers();
    S.niva = n;
    S.idx = 0;
    S.stjarnor = 0;
    S.lista = nivaLista(n);
    ruta.hidden = true;
    nivaKnapp.textContent = 'Nivå ' + n;
    stjarnText.textContent = '0';
    visaUppgift();
    sen(function () { if (S.niva === n) tala(window.ELEV.NIVA_TAL[n]); }, 1100);
  }

  function starta() {
    startskarm.hidden = true;
    hud.hidden = false;
    spel.hidden = false;
    requestAnimationFrame(function () { startaNiva(1); });
    spår('round_start');
  }

  document.getElementById('spela').addEventListener('click', starta);
  document.getElementById('rutaKnapp').addEventListener('click', function () {
    if (this.dataset.nästa) startaNiva(S.niva + 1);
    else startaNiva(1);
  });
  nivaKnapp.addEventListener('click', function () { startaNiva(S.niva >= 3 ? 1 : S.niva + 1); });
  knapp.addEventListener('click', function () { nästa(); });
  document.getElementById('ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
      try { window.__rostStopp && window.__rostStopp(); } catch (e) {}
      spår('sound_off');
    }
  });

  window.addEventListener('resize', function () { if (S.lista.length) ritaPrickar(); });

  // dev/test-hake
  window.__game = { S: S, starta: starta, startaNiva: startaNiva, rösta: rösta, svara: svara,
                    nästa: nästa, visaUppgift: visaUppgift, väljarSVG: väljarSVG };
})();
