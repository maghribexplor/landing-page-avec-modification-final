/* ============================================================
   Maghrib Explor — Thaïlande / Phuket · Landing page
   JavaScript (sans dépendance)
   ------------------------------------------------------------
   À PERSONNALISER :
   · WHATSAPP  → le numéro WhatsApp de l'agence (format international,
                 sans "+" ni espaces).  Ex. Maroc : 2126XXXXXXXX
   · ITINERAIRE / ATOUTS → les textes et les photos ci-dessous.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Réglages ---------- */
  var WHATSAPP = "212667999209";

  var IMG = "https://images.unsplash.com/";
  var img = function (id, w) {
    return IMG + id + "?auto=format&fit=crop&w=" + (w || 1000) + "&q=80";
  };
  var waLink = function (msg) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
  };
  var icon = function (name) {
    return '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  };

  /* ---------- 1. Données : pourquoi Phuket ---------- */
  var atouts = [
    {
      title: "Des îles parmi les plus belles d'Asie",
      text: "Eaux turquoise, falaises calcaires et lagons accessibles en bateau depuis Phuket.",
      image: "photo-1552465011-b4e21bf6e79a",
      alt: "Bateaux traditionnels en bois sur une plage de Phuket"
    },
    {
      title: "Un monde sous-marin intact",
      text: "Snorkeling au-dessus des récifs coralliens, dans une eau claire et chaude toute l'année.",
      image: "photo-1637308109237-4ea1a7dd22f5",
      alt: "Récif corallien coloré et poissons sous la surface"
    },
    {
      title: "L'aventure à portée de main",
      text: "Quad à travers la jungle, plantations et points de vue sur toute l'île.",
      image: "photo-1591993221022-c3b5ee009325",
      alt: "Deux personnes en quad sur un chemin de forêt"
    },
    {
      title: "Une rencontre qui reste",
      text: "Approcher les éléphants dans un sanctuaire consacré à leur bien-être.",
      image: "photo-1732272823165-020181465e38",
      alt: "Visiteur auprès d'un éléphant dans la forêt"
    },
    {
      title: "Une culture chaleureuse",
      text: "Danses traditionnelles, temples, marchés de nuit et cuisine thaïlandaise.",
      image: "photo-1718377793684-f5a6c8446792",
      alt: "Danseuses en costume traditionnel thaïlandais"
    },
    {
      title: "Le temps de ne rien faire",
      text: "Des journées entièrement libres pour profiter des plages à votre rythme.",
      image: "photo-1601000234047-d9308ea1ed51",
      alt: "Cocotier au bord d'une eau turquoise"
    }
  ];

  /* ---------- 2. Données : programme jour par jour ---------- */
  var programme = [
    {
      day: 1,
      title: "Casablanca → Phuket",
      image: "photo-1539612793508-4539a972242b",
      alt: "Avion au-dessus des nuages à l'heure dorée",
      items: [
        { ic: "clock", t: "Rendez-vous à l'aéroport Mohammed V et assistance aux formalités d'enregistrement." },
        { ic: "plane", t: "Décollage à destination de Phuket." },
        { ic: "utensils", t: "Repas et nuit à bord." }
      ]
    },
    {
      day: 2,
      title: "Arrivée à Phuket",
      image: "photo-1623718649591-311775a30c43",
      alt: "Piscine d'un hôtel entourée de palmiers",
      items: [
        { ic: "users", t: "Accueil à l'aéroport par notre correspondant local." },
        { ic: "van", t: "Transfert privé jusqu'à l'hôtel 4★." },
        { ic: "hotel", t: "Installation, puis temps libre pour vous reposer ou découvrir les environs." }
      ]
    },
    {
      day: 3,
      title: "Les îles Phi Phi",
      image: "photo-1534008897995-27a23e859048",
      alt: "Bateaux dans la baie de Maya Bay entre les falaises",
      offert: true,
      items: [
        { ic: "boat", t: "Départ en bateau vers Koh Phi Phi Don, Koh Phi Phi Leh, Pileh Lagoon et Maya Bay." },
        { ic: "waves", t: "Baignade et snorkeling au-dessus des récifs." },
        { ic: "utensils", t: "Déjeuner buffet inclus." },
        { ic: "sun", t: "Retour à Phuket en fin de journée." }
      ]
    },
    {
      day: 4,
      title: "Phuket libre et soirée thaïlandaise",
      image: "photo-1718377793684-f5a6c8446792",
      alt: "Danseuses en costume traditionnel thaïlandais dans la rue",
      items: [
        { ic: "sun", t: "Journée libre : plages, marchés locaux, découverte de l'île ou détente à l'hôtel." }
      ],
      option: {
        label: "Option — Siam Niramit",
        text: "Grand spectacle traditionnel, dîner buffet et transferts compris.",
        price: "700 DHS / personne"
      }
    },
    {
      day: 5,
      title: "Les îles Khai",
      image: "photo-1682687981630-cefe9cd73072",
      alt: "Personne en snorkeling au-dessus d'un récif corallien",
      items: [
        { ic: "boat", t: "Navigation vers Khai Nok, puis Khai Nui." },
        { ic: "waves", t: "Snorkeling et découverte des récifs coralliens." },
        { ic: "utensils", t: "Déjeuner sur l'île de Khai Nok." },
        { ic: "sun", t: "Plage et détente avant le retour à Phuket." }
      ],
      option: {
        label: "Option — Excursion îles Khai",
        text: "Bateau, guide et déjeuner compris.",
        price: "700 DHS / personne"
      }
    },
    {
      day: 6,
      title: "Expédition en quad",
      image: "photo-1582959746698-660400376dd6",
      alt: "Deux quads sur un chemin de terre en pleine nature",
      offert: true,
      items: [
        { ic: "quad", t: "Découverte des paysages naturels de Phuket en quad, encadrée par un guide." },
        { ic: "palm", t: "Chemins forestiers, plantations et points de vue sur l'île." }
      ]
    },
    {
      day: 7,
      title: "Rencontre avec les éléphants",
      image: "photo-1551350952-b53990fa38b4",
      alt: "Visiteur auprès de deux éléphants au bord de l'eau",
      items: [
        { ic: "paw", t: "Visite possible de l'Elephant Jungle Sanctuary de Phuket." },
        { ic: "heart", t: "Découverte des éléphants dans un cadre dédié à leur bien-être." },
        { ic: "camera", t: "Expérience de nourrissage et photos souvenirs." }
      ],
      option: {
        label: "Option — Elephant Jungle Sanctuary",
        text: "Visite guidée, nourrissage et transferts compris.",
        price: "700 DHS / personne"
      }
    },
    {
      day: 8,
      title: "Phuket à votre rythme",
      image: "photo-1601225612316-b4733315a717",
      alt: "Vue sur une plage tropicale depuis les hauteurs",
      items: [
        { ic: "sun", t: "Dernière journée libre : plages et détente." },
        { ic: "bag", t: "Shopping et marchés pour les derniers souvenirs." },
        { ic: "camera", t: "Balades et photos aux plus beaux points de vue de l'île." }
      ]
    },
    {
      day: 9,
      title: "Phuket → Casablanca",
      image: "photo-1539612793508-4539a972242b",
      alt: "Avion au-dessus des nuages",
      items: [
        { ic: "coffee", t: "Petit-déjeuner à l'hôtel." },
        { ic: "clock", t: "Temps libre selon l'horaire du vol." },
        { ic: "van", t: "Transfert vers l'aéroport international de Phuket." },
        { ic: "plane", t: "Vol retour vers Casablanca." }
      ]
    },
    {
      day: 10,
      title: "Arrivée à Casablanca",
      image: "photo-1538230575309-59dfc388ae36",
      alt: "Minaret de la mosquée Hassan II à Casablanca",
      items: [
        { ic: "pin", t: "Arrivée à Casablanca." },
        { ic: "heart", t: "Fin du séjour — et des souvenirs pour longtemps." }
      ]
    }
  ];

  /* ---------- 3. Rendu : carrousel des atouts ---------- */
  function renderAtouts() {
    var track = document.getElementById("carTrack");
    var dots = document.getElementById("carDots");
    if (!track) return;

    track.innerHTML = atouts
      .map(function (a, i) {
        return (
          '<div class="car__card reveal" style="--i:' + i + '">' +
            '<article class="card">' +
              '<div class="card__media">' +
                '<img src="' + img(a.image, 900) + '" alt="' + a.alt + '" loading="lazy" />' +
              "</div>" +
              '<div class="card__body">' +
                '<h3 class="h3">' + a.title + "</h3>" +
                '<p class="card__text">' + a.text + "</p>" +
              "</div>" +
            "</article>" +
          "</div>"
        );
      })
      .join("");

    if (dots) {
      dots.innerHTML = atouts
        .map(function (_, i) {
          return '<button class="dot' + (i === 0 ? " is-active" : "") + '" data-dot="' + i + '" aria-label="Aller à la carte ' + (i + 1) + '"></button>';
        })
        .join("");
    }
  }

  /* ---------- 4. Rendu : programme ---------- */
  function renderProgramme() {
    var wrap = document.getElementById("timeline");
    if (!wrap) return;

    wrap.innerHTML = programme
      .map(function (d, i) {
        var badge = d.offert
          ? '<span class="tag-offert">' + icon("gift") + " Activité offerte</span>"
          : "";

        var option = d.option
          ? '<div class="tl__option">' +
              "<b>" + d.option.label + "</b><br />" +
              "<span>" + d.option.text + "</span><br />" +
              '<span class="tl__price">' + d.option.price + "</span>" +
            "</div>"
          : "";

        var items = d.items
          .map(function (it) {
            return "<li>" + icon(it.ic || "check") + "<span>" + it.t + "</span></li>";
          })
          .join("");

        return (
          '<div class="tl__item reveal" style="--i:' + Math.min(i, 4) + '">' +
            '<div class="tl__marker"><small>JOUR</small><b>' + d.day + "</b></div>" +
            '<article class="tl__card">' +
              '<div class="tl__media"><img src="' + img(d.image, 700) + '" alt="' + d.alt + '" loading="lazy" /></div>' +
              '<div class="tl__body">' +
                '<div class="tl__head"><h3 class="h3">' + d.title + "</h3>" + badge + "</div>" +
                '<ul class="tl__list">' + items + "</ul>" +
                option +
              "</div>" +
            "</article>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ---------- 5. Liens WhatsApp ---------- */
  function initWhatsapp() {
    var links = document.querySelectorAll("[data-wa]");
    Array.prototype.forEach.call(links, function (a) {
      a.href = waLink(a.getAttribute("data-wa"));
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  }

  /* ---------- 6. Apparition au défilement ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  /* ---------- 7. Carrousel : flèches, points, glisser ---------- */
  function initCarousel() {
    var track = document.getElementById("carTrack");
    var prev = document.getElementById("carPrev");
    var next = document.getElementById("carNext");
    var dotsWrap = document.getElementById("carDots");
    if (!track) return;

    function step() {
      var card = track.querySelector(".car__card");
      return card ? card.getBoundingClientRect().width + 18 : 320;
    }

    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });

    function refresh() {
      var dots = track.parentNode.querySelectorAll(".dot");
      var index = Math.round(track.scrollLeft / step());
      Array.prototype.forEach.call(dots, function (d, i) {
        d.classList.toggle("is-active", i === Math.min(index, dots.length - 1));
      });
      if (prev) prev.disabled = track.scrollLeft < 8;
      if (next) next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 8;
    }
    track.addEventListener("scroll", function () { window.requestAnimationFrame(refresh); }, { passive: true });
    window.addEventListener("resize", refresh);
    setTimeout(refresh, 250);

    if (dotsWrap) {
      dotsWrap.addEventListener("click", function (e) {
        var dot = e.target.closest("[data-dot]");
        if (!dot) return;
        track.scrollTo({ left: parseInt(dot.getAttribute("data-dot"), 10) * step(), behavior: "smooth" });
      });
    }

    // Glisser à la souris (ordinateur)
    var down = false, startX = 0, startScroll = 0;
    track.addEventListener("mousedown", function (e) {
      down = true; startX = e.pageX; startScroll = track.scrollLeft;
    });
    window.addEventListener("mouseup", function () { down = false; });
    track.addEventListener("mousemove", function (e) {
      if (!down) return;
      e.preventDefault();
      track.scrollLeft = startScroll - (e.pageX - startX);
    });
  }

  /* ---------- 8. Compteurs de prix ---------- */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    function animate(el, target) {
      var duration = 1300;
      var start = performance.now();
      function tick(now) {
        var p = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("fr-FR");
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(counters, function (c) {
        c.textContent = parseInt(c.getAttribute("data-count"), 10).toLocaleString("fr-FR");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target, parseInt(entry.target.getAttribute("data-count"), 10));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    Array.prototype.forEach.call(counters, function (c) { io.observe(c); });
  }

  /* ---------- 9. En-tête + barre mobile ---------- */
  function initChrome() {
    var header = document.getElementById("header");
    var bar = document.getElementById("mobilebar");
    var last = 0;

    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        if (header) header.classList.toggle("is-stuck", y > 20);
        if (bar) bar.classList.toggle("is-visible", y > window.innerHeight * 0.8);
        last = y;
      },
      { passive: true }
    );
  }

  /* ---------- Démarrage ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderAtouts();
    renderProgramme();
    initWhatsapp();
    initCarousel();
    initCounters();
    initChrome();
    requestAnimationFrame(initReveal);
  });
})();
