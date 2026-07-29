/* ============================================================
   OKTAVE — shared site behaviour
   Injects the sticky nav (hoverable mega-dropdowns, 15 links each,
   HR-separated with padding) + footer, plus motion/interaction.
   ============================================================ */
(function () {
  "use strict";

  /* ---- Nav model : each top item -> a mega dropdown of ~15 links
          split into groups separated by <hr> (padding on both sides). ---- */
  const NAV = [
    {
      label: "Sound", icon: "fa-compact-disc",
      groups: [
        [
          ["index.html#latest", "fa-bolt", "Latest Release"],
          ["music.html", "fa-compact-disc", "Discography"],
          ["music.html#singles", "fa-record-vinyl", "Singles & EPs"],
          ["music.html#remixes", "fa-shuffle", "Remixes"],
          ["music.html#mixes", "fa-headphones", "DJ Mixes"],
        ],
        [
          ["music.html#stems", "fa-layer-group", "Stems & Samples"],
          ["music.html#soundtrack", "fa-film", "Soundtrack Work"],
          ["music.html#collabs", "fa-users", "Collaborations"],
          ["music.html#unreleased", "fa-lock", "Vault / Unreleased"],
          ["music.html#credits", "fa-list-check", "Production Credits"],
        ],
        [
          ["index.html#press", "fa-newspaper", "Press & Reviews"],
          ["index.html#playlists", "fa-list-ol", "Playlists"],
          ["contact.html#licensing", "fa-file-signature", "Sync Licensing"],
          ["contact.html#booking", "fa-envelope-open-text", "Booking"],
          ["analytics.html", "fa-chart-line", "Streaming Stats"],
        ],
      ],
    },
    {
      label: "Live", icon: "fa-tower-broadcast",
      groups: [
        [
          ["tour.html", "fa-route", "Tour Dates"],
          ["tour.html#upcoming", "fa-calendar-day", "Upcoming Shows"],
          ["tour.html#festivals", "fa-tent", "Festivals"],
          ["tour.html#residency", "fa-building", "Club Residency"],
          ["tour.html#past", "fa-clock-rotate-left", "Past Shows"],
        ],
        [
          ["tour.html#tickets", "fa-ticket", "Tickets"],
          ["tour.html#vip", "fa-star", "VIP & Meet"],
          ["tour.html#rider", "fa-clipboard-list", "Technical Rider"],
          ["gallery.html", "fa-camera", "Live Gallery"],
          ["gallery.html#video", "fa-video", "Live Video"],
        ],
        [
          ["tour.html#private", "fa-champagne-glasses", "Private Events"],
          ["tour.html#corporate", "fa-briefcase", "Corporate"],
          ["tour.html#weddings", "fa-ring", "Weddings"],
          ["contact.html#booking", "fa-headset", "Book The Night"],
          ["contact.html#agent", "fa-user-tie", "Agent Contact"],
        ],
      ],
    },
    {
      label: "Studio", icon: "fa-sliders",
      groups: [
        [
          ["instruments.html", "fa-guitar", "Instruments I Play"],
          ["instruments.html#keys", "fa-piano-keyboard", "Keys & Synths"],
          ["instruments.html#guitar", "fa-guitar", "Guitar & Bass"],
          ["instruments.html#drums", "fa-drum", "Drums & Percussion"],
          ["instruments.html#winds", "fa-wind", "Winds & Brass"],
        ],
        [
          ["instruments.html#rig", "fa-plug", "Studio Rig"],
          ["instruments.html#daw", "fa-computer", "DAW & Plugins"],
          ["instruments.html#modular", "fa-diagram-project", "Modular"],
          ["instruments.html#tips", "fa-lightbulb", "Production Tips"],
          ["instruments.html#presets", "fa-download", "Free Presets"],
        ],
        [
          ["editor.html", "fa-code", "Live Code Lab"],
          ["converter.html", "fa-wand-magic-sparkles", "Prompt Forge"],
          ["polymorphism.html", "fa-superscript", "Polymorphism Engine"],
          ["analytics.html", "fa-gauge-high", "Analytics Deck"],
          ["emulator.html", "fa-gamepad", "Arcade"],
          ["index.html#process", "fa-diagram-project", "The Process"],
        ],
      ],
    },
    {
      label: "More", icon: "fa-ellipsis",
      groups: [
        [
          ["index.html", "fa-house", "Home"],
          ["index.html#about", "fa-circle-info", "About Oktave"],
          ["gallery.html", "fa-images", "Gallery"],
          ["gallery.html#press", "fa-camera-retro", "Press Kit"],
          ["index.html#story", "fa-book-open", "Origin Story"],
        ],
        [
          ["editor.html", "fa-laptop-code", "Code Lab"],
          ["converter.html", "fa-link", "ChatGPT Forge"],
          ["emulator.html", "fa-ghost", "Retro Arcade"],
          ["analytics.html", "fa-chart-pie", "Dashboard"],
          ["index.html#merch", "fa-shirt", "Merch"],
        ],
        [
          ["contact.html", "fa-paper-plane", "Contact"],
          ["contact.html#newsletter", "fa-inbox", "Newsletter"],
          ["contact.html#socials", "fa-hashtag", "Socials"],
          ["contact.html#faq", "fa-circle-question", "FAQ"],
          ["contact.html#legal", "fa-scale-balanced", "Legal"],
        ],
      ],
    },
  ];

  const SOCIAL = [
    ["fa-instagram", "#"], ["fa-spotify", "#"], ["fa-soundcloud", "#"],
    ["fa-youtube", "#"], ["fa-tiktok", "#"], ["fa-bandcamp", "#"],
  ];

  function el(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }

  /* ---------------- NAV ---------------- */
  function buildNav(active) {
    const items = NAV.map((m) => {
      const groups = m.groups.map((g) =>
        g.map(([href, ic, tx]) => `<a href="${href}"><i class="fa-solid ${ic}"></i><span>${tx}</span></a>`).join("")
      ).join("<hr>");
      return `<div class="ok-item">
        <a class="ok-link" href="#" onclick="return false"><i class="fa-solid ${m.icon}"></i>${m.label}<i class="fa-solid fa-angle-down" style="font-size:.6rem;opacity:.6"></i></a>
        <div class="ok-drop">${groups}</div>
      </div>`;
    }).join("");

    const nav = el(`<nav class="ok-nav">
      <a class="ok-brand" href="index.html"><span class="mark"></span>OKTAVE</a>
      <button class="ok-burger" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
      <div class="ok-menu">
        ${items}
        <a class="ok-link ${active === "contact" ? "active" : ""}" href="contact.html" style="border:1px solid var(--line);border-radius:999px;margin-left:.4rem"><i class="fa-solid fa-paper-plane"></i>Book</a>
      </div>
    </nav>`);
    document.body.prepend(nav);

    const menu = nav.querySelector(".ok-menu");
    nav.querySelector(".ok-burger").addEventListener("click", () => menu.classList.toggle("open"));
    // Mobile: tap top item to expand its dropdown
    nav.querySelectorAll(".ok-item > .ok-link").forEach((lnk) => {
      lnk.addEventListener("click", (e) => {
        if (window.matchMedia("(max-width:920px)").matches) {
          e.preventDefault();
          lnk.parentElement.classList.toggle("expanded");
        }
      });
    });
    // Highlight active top link by page
    if (active) {
      nav.querySelectorAll(`.ok-drop a[href^="${active}.html"]`).forEach((a) => a.style.color = "var(--highlight)");
    }
    // Scrolled state
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 30);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- FOOTER ---------------- */
  function buildFooter() {
    const socials = SOCIAL.map(([ic, h]) => `<a href="${h}" class="btn-ghost" style="width:42px;height:42px;display:grid;place-items:center;padding:0" aria-label="${ic}"><i class="fa-brands ${ic}"></i></a>`).join("");
    const foot = el(`<footer class="ok-foot">
      <div class="container-x">
        <div class="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5">
          <div>
            <div class="eyebrow mb-2">Producer · DJ · Multi-Instrumentalist</div>
            <div class="foot-huge">OKTAVE</div>
          </div>
          <div class="d-flex flex-wrap gap-2">${socials}</div>
        </div>
        <hr class="hairline mb-4">
        <div class="d-flex flex-wrap justify-content-between gap-3 mono" style="font-size:.75rem;color:var(--tan-soft)">
          <span>© ${new Date().getFullYear()} OKTAVE. All frequencies reserved.</span>
          <span>Built black &amp; tan · Bootstrap 5.3.3 · HTML · CSS · JS</span>
          <span><a href="contact.html#legal">Legal</a> · <a href="contact.html#privacy">Privacy</a></span>
        </div>
      </div>
    </footer>`);
    document.body.appendChild(foot);
  }

  /* ---------------- Motion ---------------- */
  function reveals() {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.14 });
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  function cursorGlow() {
    if (window.matchMedia("(hover:none)").matches) return;
    const g = el(`<div class="cursor-glow"></div>`); document.body.appendChild(g);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() { x += (tx - x) * .12; y += (ty - y) * .12; g.style.left = x + "px"; g.style.top = y + "px"; requestAnimationFrame(loop); })();
  }

  function marquees() {
    document.querySelectorAll(".marquee .track").forEach((t) => { t.innerHTML += t.innerHTML; });
  }

  // Magnetic buttons
  function magnetic() {
    document.querySelectorAll("[data-magnet]").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  // expose small helper
  window.OK = { NAV };

  document.addEventListener("DOMContentLoaded", () => {
    const active = document.body.dataset.page || "";
    buildNav(active);
    buildFooter();
    reveals(); cursorGlow(); marquees(); magnetic();
    document.querySelector("main")?.classList.add("page-enter");
  });
})();
