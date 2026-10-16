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
    { category: "taburetes", image: "assets/taburete-simples.jpg", title: "Taburetes simples", detail: "Altura al asiento 0,75 m" },
    { category: "taburetes", image: "assets/taburete-respaldo.jpg", title: "Taburetes con respaldo", detail: "Altura al asiento 0,75 m" },
    { category: "taburetes", image: "assets/taburete-palmeta.jpg", title: "Taburetes con palmeta", detail: "Altura al asiento 0,75 m" },
    { category: "taburetes", image: "assets/taburete-desayunador.jpg", title: "Desayunador con taburetes", detail: "Juego barra + taburetes" },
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

  var grid = document.getElementById("product-grid");
  var clientShowcase = document.getElementById("client-showcase");
  var clientList = document.getElementById("client-list");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var activeCategory = "all";
  var mobileNavMq = window.matchMedia("(max-width: 720px)");

  function setHeaderHeight() {
    if (!header) return;
    document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  }

  function setNavOpen(open) {
    if (!header) return;
    header.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open && mobileNavMq.matches);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
  }

  function renderProducts() {
    var list =
      activeCategory === "all"
        ? products
        : products.filter(function (p) {
            return p.category === activeCategory;
          });

    grid.innerHTML = list
      .map(function (p) {
        return (
          '<article class="product-card">' +
          '<button type="button" data-image="' +
          p.image +
          '" data-title="' +
          p.title +
          '" data-detail="' +
          p.detail +
          '">' +
          '<img src="' +
          p.image +
          '" alt="' +
          p.title +
          '" loading="lazy" />' +
          "<figcaption><span class=\"cat\">" +
          categoryLabels[p.category] +
          "</span><p><strong>" +
          p.title +
          "</strong><br />" +
          p.detail +
          "</p></figcaption></button></article>"
        );
      })
      .join("");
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
            '<article class="client-card">' +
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
    }
    if (clientList) {
      clientList.innerHTML = otherClients
        .map(function (name) {
          return "<li>" + name + "</li>";
        })
        .join("");
    }
  }

  function openLightbox(image, title, detail) {
    lightboxImg.src = image;
    lightboxImg.alt = title;
    lightboxCaption.textContent = title + " — " + detail;
    lightbox.showModal();
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-image]");
    if (!btn) return;
    openLightbox(btn.dataset.image, btn.dataset.title, btn.dataset.detail);
  });

  function setCategoryFilter(category) {
    activeCategory = category;
    document.querySelectorAll(".filter").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.category === category);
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
      if (galeria) galeria.scrollIntoView({ behavior: "smooth" });
      setNavOpen(false);
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
    lightbox.close();
  });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) lightbox.close();
  });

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

  window.addEventListener("resize", setHeaderHeight);
  window.addEventListener("load", setHeaderHeight);
  if (header && typeof ResizeObserver !== "undefined") {
    new ResizeObserver(setHeaderHeight).observe(header);
  } else {
    setHeaderHeight();
  }

  mobileNavMq.addEventListener("change", function () {
    setNavOpen(false);
    setHeaderHeight();
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProducts();
  renderClients();
})();
