(function () {
  var products = [
    { category: "mesas", image: "assets/mesa-1.jpg", title: "Mesa de arrime", detail: "0,35 × 0,70 m" },
    { category: "mesas", image: "assets/mesa-2.jpg", title: "Mesa cuadrada", detail: "0,60 × 0,60 y 0,70 × 0,70 m" },
    { category: "mesas", image: "assets/mesa-3.jpg", title: "Mesa base central", detail: "0,60 × 0,60 y 0,70 × 0,70 m — también redondas" },
    { category: "mesas", image: "assets/mesa-4.jpg", title: "Mesa alta base central", detail: "0,50 × 0,50 y 0,60 × 0,60 m — redonda disponible" },
    { category: "mesas", image: "assets/mesa-5.jpg", title: "Mesa redonda", detail: "Ø 1,00 · 1,20 · 1,40 m" },
    { category: "mesas", image: "assets/mesa-6.jpg", title: "Mesa redonda", detail: "Ø 1,00 · 1,20 · 1,40 m" },
    { category: "mesas", image: "assets/mesa-7.jpg", title: "Mesa fija", detail: "0,60×1,00 / 0,70×1,20 / 0,70×1,40 / 0,80×1,60 m" },
    { category: "mesas", image: "assets/mesa-8.jpg", title: "Mesa trampa", detail: "0,80 × 1,30 a 1,80 m" },
    { category: "mesas", image: "assets/mesa-9.jpg", title: "Mesa redonda base central", detail: "Ø 1,20 m" },
    { category: "mesas", image: "assets/mesa-juego-bar.jpg", title: "Juego combinado para bar", detail: "Mesas y sillas a medida del local" },
    { category: "sillas", image: "assets/silla-1.jpg", title: "Silla Vasca", detail: "Alto 0,81 · ancho 0,40 · prof. 0,43 m" },
    { category: "sillas", image: "assets/silla-3.jpg", title: "Silla Vasca", detail: "Alto 0,81 · ancho 0,40 · prof. 0,43 m" },
    { category: "sillas", image: "assets/silla-4.jpg", title: "Silla Italiana", detail: "Alto 0,84 · ancho 0,43 · prof. 0,47 m" },
    { category: "sillas", image: "assets/silla-5.jpg", title: "Silla Italiana", detail: "Alto 0,84 · ancho 0,43 · prof. 0,47 m" },
    { category: "sillas", image: "assets/silla-9.jpg", title: "Silla Española", detail: "Alto 0,85 · ancho 0,43 · prof. 0,53 m" },
    { category: "sillas", image: "assets/silla-10.jpg", title: "Silla Española", detail: "Alto 0,85 · ancho 0,43 · prof. 0,53 m" },
    { category: "sillas", image: "assets/silla-7.jpg", title: "Silla Vasca con palmeta", detail: "Alto 0,81 · ancho 0,40 · prof. 0,43 m" },
    { category: "sillas", image: "assets/silla-8.jpg", title: "Silla Italiana con palmeta", detail: "Alto 0,84 · ancho 0,43 · prof. 0,47 m" },
    { category: "sillas", image: "assets/silla-6.jpg", title: "Silla bebé", detail: "Consultar medidas" },
    { category: "sillas", image: "assets/silla-tapizados.jpg", title: "Tapizados disponibles", detail: "Asiento completo / asiento aplique" },
    { category: "taburetes", image: "assets/taburete-simples.jpg", title: "Taburetes simples", detail: "Altura al asiento 0,75 m — madera clara" },
    { category: "taburetes", image: "assets/taburete-respaldo.jpg", title: "Taburetes con respaldo", detail: "Altura al asiento 0,75 m — madera oscura" },
    { category: "taburetes", image: "assets/taburete-palmeta.jpg", title: "Taburetes con respaldo", detail: "Altura al asiento 0,75 m — madera clara" },
    { category: "taburetes", image: "assets/taburete-desayunador.jpg", title: "Desayunador con taburetes", detail: "Juego barra + taburetes — madera clara" },
    { category: "taburetes", image: "assets/taburete-06.jpg", title: "Juego de bar con respaldo", detail: "Mesa alta + 2 taburetes — madera oscura" },
    { category: "taburetes", image: "assets/taburete-tapizado.jpg", title: "Juego de bar tapizado", detail: "Mesa alta + 2 taburetes — tapizado turquesa" },
    { category: "comedores", image: "assets/comedor-1.jpg", title: "Juego comedor / hogar", detail: "Línea residencial y gastronómica" },
    { category: "comedores", image: "assets/comedor-3.jpg", title: "Juego comedor / hogar", detail: "Consultar composición" },
    { category: "comedores", image: "assets/comedor-4.jpg", title: "Juego comedor / hogar", detail: "Consultar composición" },
    { category: "comedores", image: "assets/comedor-5.jpg", title: "Juego comedor / hogar", detail: "Consultar composición" },
    { category: "comedores", image: "assets/comedor-6.jpg", title: "Juego comedor", detail: "Mesa trampa 0,80 × 1,30 hasta 1,80 m" },
    { category: "comedores", image: "assets/comedor-7.jpg", title: "Juego comedor / hogar", detail: "Consultar composición" },
    { category: "comedores", image: "assets/comedor-combinado.jpg", title: "Juego combinado", detail: "Mesas y sillas a medida" },
  ];

  var featuredClients = [
    {
      name: "Paraje la Margarita",
      url: "http://www.paraje-lamargarita.com.ar",
      images: [3, 4],
    },
    {
      name: "Barlovento — Apart + Spa",
      url: "http://www.barloventoapart.com.ar/",
      images: [11, 12],
    },
    {
      name: "Zona fusion",
      url: "http://www.zonafusion.com.ar/",
      images: [3, 4],
    },
    {
      name: "Hotel PH Pro",
      url: "http://www.phpro.com.ar/",
      images: [15, 16],
    },
    {
      name: "Mallak Apart Hotel",
      url: "http://www.apartmallak.com.ar",
      images: [17, 18],
    },
    {
      name: "Terrazas del Uritorco",
      url: "http://www.terrazasdeluritorco.com.ar/",
      images: [19, 20],
    },
    {
      name: "Gondwana Pan Tierra",
      url: "http://www.gondwanapantierra.com.ar/",
      images: [21, 22],
    },
    {
      name: "Regional Patagonia",
      url: "http://www.elregionalpatagonia.com.ar",
      images: [23, 24],
    },
  ];

  var otherClients = [
    "Guardería nautica Sarthou — delta San Fernando",
    "Hotel Howard Jhonson — San Pedro",
    "Car One — Pilar",
    "Campos de Malena — Mercado Belgrano — Capital",
    "Villa Clara eventos — Córdoba",
    "Bar 7 coronas — Rosario",
    "Café del teatro — Mendoza",
    "Jockey Club Gualeguaychú — Entre Ríos",
    "Casino Gualok — Chaco",
    "Cafayate Hotel Priones — Salta",
    "Distribuidora Montes — T. del Fuego",
    "Pub Group S.A. — San Luis",
    "Hotel Antártida — Bariloche",
    "Hostería puerto de Palos — Chubut",
    "Facultad de ciencias económicas — La Plata",
    "Bar Costumbres argentinas — Rio Gallegos — Santa Cruz",
  ];

  var categoryLabels = {
    mesas: "Mesas",
    sillas: "Sillas",
    taburetes: "Taburetes",
    comedores: "Comedores",
  };

  var zoomIcon =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';

  var grid = document.getElementById("product-grid");
  var clientShowcase = document.getElementById("client-showcase");
  var clientList = document.getElementById("client-list");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var toTop = document.querySelector(".to-top");
  var navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  var sections = document.querySelectorAll("main section[id]");
  var activeCategory = "all";
  var mobileNavMq = window.matchMedia("(max-width: 1024px)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function setHeaderHeight() {
    if (!header) return;
    document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  }

  function setNavOpen(open) {
    if (!header) return;
    header.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open && mobileNavMq.matches);
    if (open && mobileNavMq.matches) {
      var bottom = header.getBoundingClientRect().bottom;
      document.documentElement.style.setProperty(
        "--nav-top",
        Math.max(0, Math.round(bottom)) + "px"
      );
    } else {
      document.documentElement.style.removeProperty("--nav-top");
    }
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
  }

  /* ------------------------------ Animaciones ----------------------------- */

  var revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        )
      : null;

  function observeReveals(root) {
    var scope = root || document;
    var items = scope.querySelectorAll("[data-reveal]:not(.is-visible)");
    items.forEach(function (el) {
      if (!revealObserver || reduceMotion.matches) {
        el.classList.add("is-visible");
        return;
      }
      var siblings = Array.prototype.filter.call(el.parentNode.children, function (node) {
        return node.hasAttribute && node.hasAttribute("data-reveal");
      });
      var index = siblings.indexOf(el);
      el.style.transitionDelay = Math.min(index, 4) * 70 + "ms";
      revealObserver.observe(el);
    });
  }

  /* ------------------------------- Catálogo ------------------------------- */

  function renderProducts() {
    if (!grid) return;

    var list =
      activeCategory === "all"
        ? products
        : products.filter(function (p) {
            return p.category === activeCategory;
          });

    grid.innerHTML = list
      .map(function (p) {
        return (
          '<article class="product-card" data-reveal>' +
          '<button type="button" data-image="' +
          p.image +
          '" data-title="' +
          p.title +
          '" data-detail="' +
          p.detail +
          '" aria-label="Ampliar ' +
          p.title +
          '">' +
          '<span class="product-media">' +
          '<img src="' +
          p.image +
          '" alt="' +
          p.title +
          '" loading="lazy" />' +
          '<span class="product-zoom">' +
          zoomIcon +
          "Ampliar</span>" +
          "</span>" +
          '<span class="product-info">' +
          '<span class="cat">' +
          categoryLabels[p.category] +
          "</span>" +
          "<strong>" +
          p.title +
          "</strong>" +
          '<span class="product-detail">' +
          p.detail +
          "</span>" +
          "</span>" +
          "</button></article>"
        );
      })
      .join("");

    observeReveals(grid);
  }

  function renderClients() {
    if (clientShowcase) {
      clientShowcase.innerHTML = featuredClients
        .map(function (c) {
          var imgs = c.images
            .map(function (id) {
              return (
                '<img src="assets/cliente-' +
                id +
                '.jpg" alt="' +
                c.name +
                '" loading="lazy" width="160" height="120" />'
              );
            })
            .join("");
          return (
            '<article class="client-card" data-reveal>' +
            '<div class="client-card-photos">' +
            imgs +
            "</div>" +
            "<h3>" +
            c.name +
            "</h3>" +
            '<a href="' +
            c.url +
            '" target="_blank" rel="noopener noreferrer">Ir al sitio</a>' +
            "</article>"
          );
        })
        .join("");

      observeReveals(clientShowcase);
    }

    if (clientList) {
      clientList.innerHTML = otherClients
        .map(function (name) {
          return "<li>" + name + "</li>";
        })
        .join("");
    }
  }

  /* ------------------------------- Lightbox ------------------------------- */

  function openLightbox(image, title, detail) {
    if (!lightbox) return;
    lightboxImg.src = image;
    lightboxImg.alt = title;
    lightboxCaption.textContent = title + " — " + detail;
    lightbox.showModal();
  }

  if (grid) {
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-image]");
      if (!btn) return;
      openLightbox(btn.dataset.image, btn.dataset.title, btn.dataset.detail);
    });
  }

  function setCategoryFilter(category) {
    activeCategory = category;
    document.querySelectorAll(".filter").forEach(function (btn) {
      var isActive = btn.dataset.category === category;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
  }

  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCategoryFilter(btn.dataset.category);
    });
  });

  document.querySelectorAll("[data-galeria-filter]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var cat = link.getAttribute("data-galeria-filter");
      setCategoryFilter(cat);
      var galeria = document.getElementById("galeria");
      if (galeria) galeria.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
      setNavOpen(false);
    });
  });

  if (lightbox) {
    lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
      lightbox.close();
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* -------------------------------- Header -------------------------------- */

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!header.classList.contains("open"));
    });
  }

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      setNavOpen(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNavOpen(false);
  });

  function updateActiveNav() {
    if (!navLinks.length) return;
    var offset = (header ? header.offsetHeight : 0) + 90;
    var current = "";
    sections.forEach(function (section) {
      var top = section.getBoundingClientRect().top + window.scrollY;
      if (top - offset <= window.scrollY) current = section.id;
    });
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + current;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (toTop) toTop.classList.toggle("visible", y > 700);
      updateActiveNav();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  window.addEventListener("resize", setHeaderHeight);
  window.addEventListener("load", setHeaderHeight);

  if (header && typeof ResizeObserver !== "undefined") {
    new ResizeObserver(setHeaderHeight).observe(header);
  } else {
    setHeaderHeight();
  }

  var onNavMqChange = function () {
    setNavOpen(false);
    setHeaderHeight();
  };

  if (typeof mobileNavMq.addEventListener === "function") {
    mobileNavMq.addEventListener("change", onNavMqChange);
  } else if (typeof mobileNavMq.addListener === "function") {
    mobileNavMq.addListener(onNavMqChange);
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProducts();
  renderClients();
  observeReveals(document);
  setHeaderHeight();
  onScroll();
})();
