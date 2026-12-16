/* Démo animée de l'accueil et calculateur de la page Tarifs.
   Aucun service externe, aucun cookie. Chaque scène est du HTML dont les éléments portent
   data-t="ms:classe ms:classe" : la classe est ajoutée à l'instant indiqué. Même démo pour
   tous les visiteurs, quel que soit le réglage « moins d'animations » de leur système
   (choix de Joris du 2026-12-16) ; un clic sur une ligne arrête l'enchaînement. */
(function () {
  'use strict';

  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';

  var CURSOR = '<svg class="d-cursor" data-t="1900:on 2700:click" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M4 2l15 11-6.5 1.2L9 21z" fill="#1a1a1a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  function slot(text, extra) {
    return '<span class="d-slot' + (extra || '') + '">' + text + '</span>';
  }

  function day(label, slots) {
    return '<div class="d-day fx" data-t="' + slots.t + ':on"><b>' + label + '</b>' + slots.html + '</div>';
  }

  var T = EN ? {
    task: {
      cap: 'The Monday report that took two hours now builds itself.',
      clock: '<span>Monday</span><b>07:00</b>',
      files: ['sales_GE.xlsx', 'sales_VD.xlsx', 'sales_NE.xlsx'],
      report: 'Weekly report',
      sent: 'Sent to the team ✓'
    },
    link: {
      cap: 'An order entered once, and all your software is up to date.',
      apps: [
        ['Online shop', 'Order no. 1042', 'Ms Rossier · CHF 89.–'],
        ['Accounting', 'Invoice 1042 created', 'CHF 89.– · due in 30 days'],
        ['E-mail', 'Confirmation sent', 'to Ms Rossier']
      ]
    },
    alert: {
      cap: 'An alert as soon as a listing matches, before other buyers.',
      filter: 'Bike · max CHF 400 · Neuchâtel',
      ads: [
        ['Scott road bike', 'CHF 950 · Lausanne', 'no'],
        ["Kids' bike, 20-inch", 'CHF 120 · Geneva', 'no'],
        ['Trek Marlin 7 mountain bike', 'CHF 380 · Neuchâtel', 'ok'],
        ['Flyer e-bike', 'CHF 1,900 · Biel', 'no']
      ],
      time: '14:32',
      app: 'Listing alert · now'
    },
    app: {
      cap: 'An online booking tool, simple for you and your clients.',
      url: 'your-site.ch',
      title: 'Your practice · Book an appointment',
      days: ['Mon', 'Tue', 'Wed', 'Thu'],
      times: [['09:00', '10:30', '14:00'], ['09:00', '11:00', '14:00'], ['10:00', '13:00', '16:00'], ['09:00', '11:00', '15:00']],
      confirm: 'Tuesday 14:00 · booked ✓'
    },
    docs: {
      cap: 'Your PDF invoices read by AI and filed in a spreadsheet, no typing.',
      file: 'invoice.pdf',
      supplier: 'Central Garage',
      total: 'Total CHF 1,284.50',
      due: 'Due 15.01.2027',
      ai: 'AI →',
      head: ['Supplier', 'Amount', 'Due'],
      rows: [['Electricity', '212.40', '05.01.27'], ['Phone', '89.90', '30.12.26']],
      add: ['Central Garage', '1,284.50', '15.01.27']
    }
  } : {
    task: {
      cap: 'Le rapport du lundi, qui prenait deux heures, se fait tout seul.',
      clock: '<span>Lundi</span><b>07:00</b>',
      files: ['ventes_GE.xlsx', 'ventes_VD.xlsx', 'ventes_NE.xlsx'],
      report: 'Rapport de la semaine',
      sent: "Envoyé à l'équipe ✓"
    },
    link: {
      cap: 'Une commande saisie une fois, et tous vos logiciels sont à jour.',
      apps: [
        ['Boutique en ligne', 'Commande n° 1042', 'Mme Rossier · CHF 89.–'],
        ['Comptabilité', 'Facture 1042 créée', 'CHF 89.– · à 30 jours'],
        ['E-mail', 'Confirmation envoyée', 'à Mme Rossier']
      ]
    },
    alert: {
      cap: "Une alerte dès qu'une annonce vous correspond, avant les autres acheteurs.",
      filter: 'Vélo · max CHF 400 · Neuchâtel',
      ads: [
        ['Vélo de route Scott', 'CHF 950 · Lausanne', 'no'],
        ['Vélo enfant 20 pouces', 'CHF 120 · Genève', 'no'],
        ['VTT Trek Marlin 7', 'CHF 380 · Neuchâtel', 'ok'],
        ['Vélo électrique Flyer', 'CHF 1 900 · Bienne', 'no']
      ],
      time: '14:32',
      app: 'Alerte annonces · maintenant'
    },
    app: {
      cap: 'Un outil de réservation en ligne, simple pour vous et vos clients.',
      url: 'votre-site.ch',
      title: 'Votre cabinet · Prendre rendez-vous',
      days: ['Lun', 'Mar', 'Mer', 'Jeu'],
      times: [['09:00', '10:30', '14:00'], ['09:00', '11:00', '14:00'], ['10:00', '13:00', '16:00'], ['09:00', '11:00', '15:00']],
      confirm: 'Mardi 14:00 · réservé ✓'
    },
    docs: {
      cap: "Vos factures PDF lues par l'IA et rangées dans un tableau, sans saisie.",
      file: 'facture.pdf',
      supplier: 'Garage du Centre',
      total: 'Total CHF 1 284.50',
      due: 'Échéance 15.01.2027',
      ai: 'IA →',
      head: ['Fournisseur', 'Montant', 'Échéance'],
      rows: [['Électricité', '212.40', '05.01.27'], ['Téléphone', '89.90', '30.12.26']],
      add: ['Garage du Centre', '1 284.50', '15.01.27']
    }
  };

  var SCENES = {
    task: function (s) {
      var files = s.files.map(function (f, i) {
        return '<div class="d-file fx" data-t="' + (400 + 200 * i) + ':on ' + (1600 + 120 * i) + ':in">' + f + '</div>';
      }).join('');
      var bars = [40, 62, 50, 86].map(function (h, i) {
        return '<i style="--h:' + h + '%" data-t="' + (2400 + 150 * i) + ':on"></i>';
      }).join('');
      return '<div class="d-rep">' +
        '<div class="d-pill fx" data-t="0:on">' + s.clock + '</div>' +
        '<div class="d-rep-row"><div class="d-files">' + files + '</div>' +
        '<div class="d-report fx" data-t="2000:on"><div class="d-report-h">' + s.report + '</div>' +
        '<div class="d-chart">' + bars + '</div>' +
        '<div class="d-sent d-ok" data-t="3400:on">' + s.sent + '</div></div></div></div>';
    },
    link: function (s) {
      var out = '';
      s.apps.forEach(function (a, i) {
        if (i > 0) out += '<div class="d-link"><i class="d-dot" data-t="' + (500 + 1100 * i) + ':on"></i></div>';
        out += '<div class="d-app fx" data-t="' + (150 * i) + ':on"><div class="d-app-h">' + a[0] + '</div>' +
          '<div class="d-entry" data-t="' + (600 + 1100 * i) + ':on"><b>' + a[1] + '</b><small>' + a[2] + '</small></div>' +
          '<i class="d-bar d-w80"></i><i class="d-bar d-w65"></i><i class="d-bar d-w50"></i></div>';
      });
      return '<div class="d-flow">' + out + '</div>';
    },
    alert: function (s) {
      var ads = s.ads.map(function (a, i) {
        return '<div class="d-ad fx" data-t="' + (450 + 350 * i) + ':on ' + (1400 + 450 * i) + ':' + a[2] + '">' +
          '<b>' + a[0] + '</b><span>' + a[1] + '</span></div>';
      }).join('');
      return '<div class="d-row"><div class="d-col d-grow">' +
        '<div class="d-pill fx" data-t="0:on">' + s.filter + '</div>' + ads + '</div>' +
        '<div class="d-phone fx" data-t="200:on 2500:buzz"><div class="d-phone-time">' + s.time + '</div>' +
        '<div class="d-notif" data-t="2500:on"><small>' + s.app + '</small><b>' + s.ads[2][0] + '</b>' + s.ads[2][1] + '</div>' +
        '</div></div>';
    },
    app: function (s) {
      var days = s.days.map(function (d, i) {
        var html = s.times[i].map(function (t, j) {
          if (i === 1 && j === 2) return '<span class="d-slot" data-t="2750:pick">' + t + CURSOR + '</span>';
          return slot(t, (i + j) % 3 === 1 ? ' x' : '');
        }).join('');
        return day(d, { t: 700 + 150 * i, html: html });
      }).join('');
      return '<div class="d-browser fx" data-t="0:on">' +
        '<div class="d-browser-bar"><i></i><i></i><i></i><span>' + s.url + '</span></div>' +
        '<div class="d-browser-body"><div class="d-app-title fx" data-t="350:on">' + s.title + '</div>' +
        '<div class="d-days">' + days + '</div>' +
        '<div class="d-confirm d-ok fx" data-t="3150:on">' + s.confirm + '</div></div></div>';
    },
    docs: function (s) {
      var head = '<div class="d-tr d-th"><span>' + s.head.join('</span><span>') + '</span></div>';
      var rows = s.rows.map(function (r) {
        return '<div class="d-tr"><span>' + r.join('</span><span>') + '</span></div>';
      }).join('');
      var add = '<div class="d-tr d-new" data-t="2650:on">' + s.add.map(function (c, i) {
        return '<span data-t="' + (2700 + 300 * i) + ':on">' + c + '</span>';
      }).join('') + '</div>';
      return '<div class="d-row">' +
        '<div class="d-doc fx" data-t="0:on"><div class="d-doc-name">' + s.file + '</div>' +
        '<b class="d-hl" data-t="900:on">' + s.supplier + '</b>' +
        '<i class="d-bar d-w80"></i><i class="d-bar d-w65"></i>' +
        '<div class="d-hl" data-t="1500:on">' + s.total + '</div>' +
        '<i class="d-bar d-w95"></i><i class="d-bar d-w50"></i>' +
        '<div class="d-hl" data-t="2000:on">' + s.due + '</div>' +
        '<i class="d-bar d-w65"></i><i class="d-bar d-w80"></i>' +
        '<div class="d-scan" data-t="250:on"></div></div>' +
        '<div class="d-pill d-ai fx" data-t="2350:on">' + s.ai + '</div>' +
        '<div class="d-table d-grow fx" data-t="100:on">' + head + rows + add + '</div></div>';
    }
  };

  /* ---------- Démo de l'accueil ---------- */
  function initDemo(root) {
    var stage = root.querySelector('.stage');
    var cap = root.querySelector('.stage-cap');
    var list = document.querySelector('.scenes');
    if (!stage || !cap || !list) return;
    var items = [].slice.call(list.querySelectorAll('li'));
    var HOLD = 3200;
    var timers = [];
    var current = -1;
    var auto = true;
    var inView = false;
    var pending = false;

    function clear() {
      timers.forEach(clearTimeout);
      timers = [];
    }

    function next() {
      if (!auto) return;
      if (document.hidden || !inView) { pending = true; return; }
      play((current + 1) % items.length);
    }

    function play(i) {
      clear();
      pending = false;
      current = i;
      var id = items[i].querySelector('button').getAttribute('data-scene');
      var s = T[id];
      stage.innerHTML = SCENES[id](s);
      cap.textContent = s.cap;
      var last = 0;
      [].forEach.call(stage.querySelectorAll('[data-t]'), function (el) {
        el.getAttribute('data-t').split(' ').forEach(function (step) {
          var p = step.split(':');
          var t = +p[0];
          if (t > last) last = t;
          timers.push(setTimeout(function () { el.classList.add(p[1]); }, t));
        });
      });
      var dur = last + HOLD;
      items.forEach(function (li, k) {
        li.classList.remove('is-active');
        li.querySelector('button').setAttribute('aria-pressed', k === i ? 'true' : 'false');
      });
      void items[i].offsetWidth;
      items[i].style.setProperty('--dur', dur + 'ms');
      items[i].classList.add('is-active');
      if (auto) timers.push(setTimeout(next, dur));
    }

    items.forEach(function (li, k) {
      li.querySelector('button').addEventListener('click', function () {
        if (auto) {
          auto = false;
          list.classList.remove('auto');
          cap.setAttribute('aria-live', 'polite');
        }
        play(k);
      });
    });

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && pending) next();
    });

    var start = +(root.getAttribute('data-start') || 0);
    if (auto) list.classList.add('auto');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView && current < 0) play(start);
        else if (inView && pending) next();
      }, { threshold: 0.3 }).observe(stage);
    } else {
      inView = true;
      play(start);
    }
  }

  /* ---------- Calculateur de la page Tarifs ---------- */
  var WEEKS = 46; // semaines de travail par an (vacances et jours fériés déduits)

  function fmt(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, EN ? ',' : ' ');
  }

  function payback(price, weekly) {
    if (!(weekly > 0) || !(price > 0)) return '';
    var w = price / weekly * 52 / WEEKS; // semaines du calendrier, vacances comprises
    if (EN) {
      if (w < 1) return 'The tool pays for itself in less than a week.';
      if (w <= 12) { w = Math.ceil(w); return 'The tool pays for itself in ' + w + (w > 1 ? ' weeks.' : ' week.'); }
      if (w <= 104) return 'The tool pays for itself in ' + Math.ceil(w * 7 / 30.44) + ' months.';
      return "Beyond two years it isn't worth it, and I'll tell you so.";
    }
    if (w < 1) return "L'outil est remboursé en moins d'une semaine.";
    if (w <= 12) { w = Math.ceil(w); return "L'outil est remboursé en " + w + (w > 1 ? ' semaines.' : ' semaine.'); }
    if (w <= 104) return "L'outil est remboursé en " + Math.ceil(w * 7 / 30.44) + ' mois.';
    return "Au-delà de deux ans, l'outil n'en vaut pas la peine, et je vous le dirai.";
  }

  function initCalc(form) {
    var cur = form.getAttribute('data-cur') || 'CHF';
    var h = form.elements.h;
    var r = form.elements.r;
    var p = form.elements.p;
    var hOut = form.querySelector('[data-out="h"]');
    var yearOut = form.querySelector('[data-out="year"]');
    var payOut = form.querySelector('[data-out="pay"]');
    var shown = null;
    var raf = 0;

    function num(input) {
      var v = parseFloat(String(input.value).replace(',', '.'));
      return v > 0 ? v : 0;
    }

    function showYear(target) {
      cancelAnimationFrame(raf);
      if (shown === null) {
        shown = target;
        yearOut.textContent = cur + ' ' + fmt(target);
        return;
      }
      var from = shown;
      var t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 350);
        shown = from + (target - from) * (1 - Math.pow(1 - k, 3));
        yearOut.textContent = cur + ' ' + fmt(shown);
        if (k < 1) raf = requestAnimationFrame(step);
      })(t0);
    }

    function update() {
      var hours = num(h);
      var weekly = hours * num(r);
      hOut.textContent = String(hours).replace('.', EN ? '.' : ',') + (EN ? ' h / week' : ' h / semaine');
      showYear(weekly * WEEKS);
      payOut.textContent = payback(num(p), weekly);
    }

    form.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    update();
  }

  var demo = document.querySelector('[data-demo]');
  if (demo) initDemo(demo);
  var calc = document.querySelector('[data-calc]');
  if (calc) initCalc(calc);
})();
