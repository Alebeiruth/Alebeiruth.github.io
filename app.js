// Renderiza o portfólio a partir de data/portfolio.js e cuida de idioma e ScrollSpy.
(function () {
  "use strict";

  const DATA = window.PORTFOLIO;
  const LANGS = { pt: "pt-BR", en: "en-US", es: "es-ES" };

  // Textos fixos da interface (o conteúdo fica em data/portfolio.js).
  const UI = {
    pt: {
      docTitle: "Alexandre Beiruth · Engenheiro de Software & IA",
      skip: "Pular para o conteúdo", navLabel: "Seções", langLabel: "Idioma",
      navAbout: "Sobre", navExp: "Carreira", navProjects: "Projetos", emailLabel: "Enviar e-mail",
      more: "Ler mais", less: "Ler menos",
      zoom: "Ampliar imagem", zoomVideo: "Ampliar vídeo", close: "Fechar",
      link: { site: "Site ↗", github: "GitHub ↗", pitch: "Pitch ↗", paper: "Artigo ↗", doi: "DOI ↗", kaggle: "Kaggle ↗", instagram: "Instagram ↗" },
      footer: "Feito à mão com HTML, CSS e JavaScript. Publicado no GitHub Pages."
    },
    en: {
      docTitle: "Alexandre Beiruth · Software & AI Engineer",
      skip: "Skip to content", navLabel: "Sections", langLabel: "Language",
      navAbout: "About", navExp: "Career", navProjects: "Projects", emailLabel: "Send email",
      more: "Read more", less: "Read less",
      zoom: "Enlarge image", zoomVideo: "Enlarge video", close: "Close",
      link: { site: "Website ↗", github: "GitHub ↗", pitch: "Pitch ↗", paper: "Paper ↗", doi: "DOI ↗", kaggle: "Kaggle ↗", instagram: "Instagram ↗" },
      footer: "Hand-built with HTML, CSS and JavaScript. Hosted on GitHub Pages."
    },
    es: {
      docTitle: "Alexandre Beiruth · Ingeniero de Software e IA",
      skip: "Saltar al contenido", navLabel: "Secciones", langLabel: "Idioma",
      navAbout: "Sobre mí", navExp: "Trayectoria", navProjects: "Proyectos", emailLabel: "Enviar correo",
      more: "Leer más", less: "Leer menos",
      zoom: "Ampliar imagen", zoomVideo: "Ampliar vídeo", close: "Cerrar",
      link: { site: "Web ↗", github: "GitHub ↗", pitch: "Pitch ↗", paper: "Artículo ↗", doi: "DOI ↗", kaggle: "Kaggle ↗", instagram: "Instagram ↗" },
      footer: "Hecho a mano con HTML, CSS y JavaScript. Publicado en GitHub Pages."
    }
  };

  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  };
  const t = (obj, lang) => (obj && (obj[lang] ?? obj.pt)) || "";

  // ---------- Thumbnails ----------
  function paperSvg() {
    // Visualização abstrata: três séries temporais (gasolina, diesel, etanol) com 12 meses previstos.
    const series = [
      { d: "M0 62 C20 52 34 66 52 54 S86 40 104 48 S138 30 160 36", o: 1 },
      { d: "M0 74 C18 70 36 80 54 70 S88 60 106 66 S140 52 160 56", o: 0.55 },
      { d: "M0 44 C22 30 38 50 56 38 S90 22 108 34 S142 14 160 22", o: 0.3 }
    ];
    const paths = series.map(s =>
      `<path d="${s.d}" fill="none" stroke="#38BDF8" stroke-opacity="${s.o}" stroke-width="1.6" stroke-linecap="round"/>`
    ).join("");
    return `<svg class="paper-svg" viewBox="0 0 160 90" preserveAspectRatio="none" aria-hidden="true">
      <g stroke="#1E293B" stroke-width="0.6">
        <line x1="0" y1="22" x2="160" y2="22"/><line x1="0" y1="45" x2="160" y2="45"/><line x1="0" y1="68" x2="160" y2="68"/>
      </g>
      <line x1="112" y1="6" x2="112" y2="86" stroke="#94A3B8" stroke-opacity="0.5" stroke-width="0.6" stroke-dasharray="2 2"/>
      ${paths}
      <circle cx="160" cy="36" r="2.4" fill="#38BDF8"/>
    </svg>`;
  }

  function initials(title) {
    return title.replace(/<[^>]+>/g, "").split(/[\s—-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  }

  function thumbnail(item, lang) {
    const fig = el("figure", "thumb thumb--" + (item.mode === "academic-paper" ? "paper" : item.mode));

    if (item.mode === "academic-paper") {
      fig.innerHTML = `<span class="paper-seal">IEEE ICMLA 2024</span>${paperSvg()}<span class="paper-doi">DOI: ${item.doi}</span>`;
      fig.setAttribute("aria-hidden", "true");
      return fig;
    }

    if (!item.image) {
      fig.className = "thumb thumb--missing";
      fig.textContent = item.monogram || initials(t(item.title, "en"));
      fig.setAttribute("aria-hidden", "true");
      return fig;
    }

    if (item.mode === "screenshot") fig.appendChild(el("div", "chrome", "<i></i><i></i><i></i>"));

    const img = el("img");
    img.src = item.image;
    img.alt = t(item.alt, lang);
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      // Fallback elegante quando a imagem ainda não existe.
      fig.className = "thumb thumb--missing";
      fig.textContent = initials(t(item.title, "en"));
      fig.setAttribute("aria-hidden", "true");
    });
    fig.appendChild(img);

    // Vídeo curto em loop sobre a imagem (que vira poster/fallback).
    // Só toca quando visível e se o usuário não pediu menos movimento.
    if (item.video && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const v = el("video");
      v.src = item.video;
      v.poster = item.image;
      v.muted = true; v.loop = true; v.playsInline = true;
      v.preload = "none";
      v.setAttribute("aria-hidden", "true");
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
      }, { threshold: 0.25 }).observe(fig);
      fig.appendChild(v);
    }

    if (item.badge) {
      const b = el("img", "badge");
      b.src = item.badge;
      b.alt = t(item.badgeAlt, lang);
      b.loading = "lazy";
      fig.appendChild(b);
    }

    // Botão transparente sobre a miniatura que abre a imagem ampliada.
    if (item.zoom) {
      const z = el("button", "zoom");
      z.type = "button";
      z.setAttribute("aria-label", `${UI[lang][item.zoomVideo ? "zoomVideo" : "zoom"]}: ${img.alt}`);
      z.addEventListener("click", () => openLightbox(item, img.alt, lang));
      img.addEventListener("error", () => z.remove());
      fig.appendChild(z);
    }
    return fig;
  }

  // ---------- Lightbox ----------
  const lightbox = el("dialog", "lightbox", '<button type="button" class="lightbox-close">×</button>');
  // Qualquer clique fora da própria imagem fecha; Esc já é nativo do <dialog>.
  lightbox.addEventListener("click", e => { if (!e.target.matches("img, video")) lightbox.close(); });
  // Remove a mídia ao fechar, para o vídeo não continuar tocando escondido.
  lightbox.addEventListener("close", () => lightbox.querySelector("img, video")?.remove());
  document.body.appendChild(lightbox);

  function openLightbox(item, alt, lang) {
    lightbox.querySelector("img, video")?.remove();
    let media;
    if (item.zoomVideo) {
      media = el("video");
      media.muted = true; media.loop = true; media.autoplay = true; media.playsInline = true;
      media.controls = true;
      media.poster = item.image;
      media.setAttribute("aria-label", alt);
    } else {
      media = el("img");
      media.alt = alt;
    }
    media.src = item.zoomVideo || item.image;
    lightbox.appendChild(media);
    lightbox.setAttribute("aria-label", alt);
    lightbox.querySelector("button").setAttribute("aria-label", UI[lang].close);
    lightbox.showModal();
  }

  // ---------- Cards ----------
  function card(item, lang) {
    const ui = UI[lang];
    const li = el("li");
    const art = el("article", "card");
    art.appendChild(thumbnail(item, lang));

    const body = el("div", "card-body");
    body.appendChild(el("p", "card-meta", t(item.org, lang)));
    body.appendChild(el("h3", "card-title", t(item.title, lang)));

    const desc = el("p", "card-desc", t(item.desc, lang));
    body.appendChild(desc);
    const more = el("button", "more", ui.more);
    more.type = "button";
    more.hidden = true;
    more.setAttribute("aria-expanded", "false");
    more.addEventListener("click", () => {
      const open = desc.classList.toggle("is-open");
      more.textContent = open ? ui.less : ui.more;
      more.setAttribute("aria-expanded", String(open));
    });
    body.appendChild(more);

    if (item.metric) body.appendChild(el("p", "impact", t(item.metric, lang)));

    const tags = el("ul", "tags");
    tags.setAttribute("aria-label", "Stack");
    item.stack.forEach(s => tags.appendChild(el("li", "", s)));
    body.appendChild(tags);

    if (item.links && item.links.length) {
      const links = el("p", "card-links");
      item.links.forEach(l => {
        const a = el("a", "", ui.link[l.kind] || l.url);
        a.href = l.url; a.target = "_blank"; a.rel = "noopener";
        links.appendChild(a);
      });
      body.appendChild(links);
    }
    if (item.note) body.appendChild(el("p", "card-note", t(item.note, lang)));

    art.appendChild(body);
    li.appendChild(art);
    li._desc = desc; li._more = more;
    return li;
  }

  // Mostra "Ler mais" só quando o texto foi realmente cortado.
  function updateClamps() {
    document.querySelectorAll(".cards > li").forEach(li => {
      const d = li._desc, m = li._more;
      if (!d || d.classList.contains("is-open")) return;
      m.hidden = d.scrollHeight <= d.clientHeight + 2;
    });
  }

  // ---------- Render ----------
  function render(lang) {
    const ui = UI[lang];
    const p = DATA.profile;

    document.documentElement.lang = LANGS[lang];
    document.title = ui.docTitle;
    document.querySelector('meta[name="description"]').setAttribute("content", `${p.name}, ${t(p.role, lang)}: ${t(p.tagline, lang)}`);

    $("#name").textContent = p.name;
    $("#role").textContent = t(p.role, lang);
    $("#languages").textContent = t(p.languages, lang);
    $("#tagline").textContent = t(p.tagline, lang);
    $("#link-github").href = p.links.github;
    $("#link-linkedin").href = p.links.linkedin;
    $("#link-email").href = "mailto:" + p.links.email;
    $("#email-text").textContent = p.links.email;

    document.querySelectorAll("[data-i18n]").forEach(n => { n.textContent = ui[n.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-attr]").forEach(n => {
      const [attr, key] = n.dataset.i18nAttr.split(":");
      n.setAttribute(attr, ui[key]);
    });

    $("#about").innerHTML = t(p.about, lang).map(par => `<p>${par}</p>`).join("");

    // Nome da empresa, com os trechos de orgLinks virando links externos.
    function renderOrg(job, lang) {
      const p = el("p", "job-org");
      let rest = typeof job.org === "string" ? job.org : t(job.org, lang);
      (job.orgLinks || []).forEach(l => {
        const text = l.match || rest;
        const i = rest.indexOf(text);
        if (i < 0) return;
        if (i > 0) p.appendChild(document.createTextNode(rest.slice(0, i)));
        const a = el("a", "", text);
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        p.appendChild(a);
        rest = rest.slice(i + text.length);
      });
      if (rest) p.appendChild(document.createTextNode(rest));
      return p;
    }

    // Experiência
    const tl = $("#timeline");
    tl.innerHTML = "";
    DATA.experience.forEach(job => {
      const li = el("li", "job");
      li.appendChild(el("p", "job-date", t(job.period, lang)));
      const body = el("div", "job-body");
      body.appendChild(el("h3", "job-title", t(job.role, lang)));
      body.appendChild(renderOrg(job, lang));
      body.appendChild(el("p", "job-desc", t(job.summary, lang)));
      const tags = el("ul", "tags");
      tags.setAttribute("aria-label", "Stack");
      job.stack.forEach(s => tags.appendChild(el("li", "", s)));
      body.appendChild(tags);
      li.appendChild(body);
      tl.appendChild(li);
    });

    // Navegação
    const nav = $("#nav-list");
    nav.innerHTML = "";
    [{ id: "sobre", label: ui.navAbout }, { id: "experiencia", label: ui.navExp }].concat(DATA.sections.map(s => ({ id: s.id, label: t(s.navTitle || s.title, lang), sub: true })))
      .forEach((s, i) => {
        // Rótulo informativo (não clicável) agrupando as seções de projetos.
        if (s.sub && !nav.querySelector(".nav-sub")) {
          nav.appendChild(el("li", "nav-group", ui.navProjects));
        }
        const li = el("li", s.sub ? "nav-sub" : "");
        const a = el("a", "", s.label);
        a.href = "#" + s.id;
        a.dataset.target = s.id;
        li.appendChild(a);
        nav.appendChild(li);
      });

    // Pilares
    const host = $("#pillars");
    host.innerHTML = "";
    DATA.sections.forEach(s => {
      const sec = el("section", "section");
      sec.id = s.id;
      sec.setAttribute("aria-labelledby", s.id + "-title");
      const h = el("h2", "section-title", t(s.title, lang));
      h.id = s.id + "-title";
      sec.appendChild(h);
      sec.appendChild(el("p", "section-intro", t(s.intro, lang)));
      const ul = el("ul", "cards");
      s.items.forEach(item => ul.appendChild(card(item, lang)));
      sec.appendChild(ul);
      host.appendChild(sec);
    });

    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    requestAnimationFrame(updateClamps);
    setupScrollSpy();
  }

  // ---------- ScrollSpy ----------
  let observer;
  function setupScrollSpy() {
    if (observer) observer.disconnect();
    const links = [...document.querySelectorAll("#nav-list a")];
    const setActive = id => links.forEach(a => {
      if (a.dataset.target === id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    const visible = new Map();
    observer = new IntersectionObserver(entries => {
      entries.forEach(e => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      // Ativa a primeira seção visível, na ordem do documento.
      const first = links.map(a => a.dataset.target).find(id => (visible.get(id) || 0) > 0);
      if (first) setActive(first);
    }, { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] });
    links.forEach(a => { const s = document.getElementById(a.dataset.target); if (s) observer.observe(s); });
    setActive("sobre");
  }

  // ---------- Idioma ----------
  function initialLang() {
    try {
      const saved = localStorage.getItem("portfolio-lang");
      if (saved && UI[saved]) return saved;
    } catch (e) { /* storage indisponível */ }
    const nav = (navigator.language || "pt").toLowerCase();
    if (nav.startsWith("en")) return "en";
    if (nav.startsWith("es")) return "es";
    return "pt";
  }

  function setLang(lang) {
    const y = window.scrollY;
    render(lang);
    window.scrollTo(0, y);
    try { localStorage.setItem("portfolio-lang", lang); } catch (e) { /* ignora */ }
  }

  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  window.addEventListener("resize", () => requestAnimationFrame(updateClamps));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateClamps);

  render(initialLang());
})();
