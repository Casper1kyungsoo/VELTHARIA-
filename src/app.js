
(() => {
  const config = window.VELTHARIA_CONFIG || {};

  const hasSupabaseConfig =
    config.supabaseUrl?.startsWith("https://") &&
    config.supabaseAnonKey &&
    !config.supabaseAnonKey.startsWith("YOUR_");

  const supabase = hasSupabaseConfig && window.supabase
    ? window.supabase.createClient(
        config.supabaseUrl,
        config.supabaseAnonKey
      )
    : null;

  const app = document.getElementById("app");

  const state = {
    lang: localStorage.getItem("veltharia-lang") || "en",

    theme: {
      accent: "#aa8bd7",
      silver: "#d8d2e8",
      background: "#090810"
    },

    families: [
      {
        slug: "velorian",
        name: "Velorian",
        subtitle: "Children of the Hollow Star",
        image: "assets/family-placeholder.svg",
        summary: "A lineage bound to the silence between stars."
      },
      {
        slug: "caelvan",
        name: "Caelvan",
        subtitle: "The First Flame",
        image: "assets/family-placeholder.svg",
        summary: "A house shaped by fire, will and endurance."
      },
      {
        slug: "eldoria",
        name: "Eldoria",
        subtitle: "The First Dream",
        image: "assets/family-placeholder.svg",
        summary: "A lineage carrying the memory of the first dream."
      },
      {
        slug: "aureth",
        name: "Aureth",
        subtitle: "",
        image: "assets/family-placeholder.svg",
        summary: ""
      }
    ],

    cities: [
      {
        slug: "valeris",
        name: "Valeris",
        subtitle: "The Capital",
        summary: "The shared heart of Veltharia."
      },
      {
        slug: "darkmoor",
        name: "Darkmoor",
        subtitle: "The Old Dominion",
        summary: "An ancient city of shadowed halls."
      },
      {
        slug: "wardville",
        name: "Wardville",
        subtitle: "The Northern City",
        summary: "A city of knowledge and old customs."
      },
      {
        slug: "lemoria",
        name: "Lemoria",
        subtitle: "The Verdant City",
        summary: "A city shaped by living waters."
      },
      {
        slug: "elaron",
        name: "Elaron",
        subtitle: "The Four Seasons",
        summary: "A city where the seasons meet."
      }
    ]
  };

  const dictionaries = {
    en: {
      "nav.home": "Home",
      "nav.world": "Our World",
      "nav.families": "Families",
      "nav.cities": "Cities",
      "nav.profiles": "Profiles",
      "nav.about": "About",
      "nav.contact": "Support",
      "footer.note": "A realm shaped by bloodlines, memory and stars.",
      "hero.eyebrow": "A WORLD BEYOND THE ORDINARY",
      "hero.title": "Where legacies<br>outlive the stars.",
      "hero.body": "Enter a realm of ancient houses, hidden powers and cities carrying stories older than memory.",
      "hero.cta": "Discover the realm",
      "home.families": "The Great Houses",
      "home.familiesText": "Every lineage carries a different fragment of Veltharia’s past.",
      "home.cities": "Five cities. One realm.",
      "home.world": "Explore our world",
      "families.title": "The Great Houses",
      "families.intro": "Four lineages. Four origins. One intertwined history.",
      "cities.title": "The Five Cities",
      "cities.intro": "Explore the places that shape the realm.",
      "enter": "Explore lineage",
      "read": "Discover more",
      "world.title": "Our World",
      "world.body": "Veltharia is a realm built upon old histories, inherited powers and the choices of those who live within it.",
      "profiles.title": "Profiles",
      "profiles.body": "Member profiles will be available here when the profile system is connected.",
      "about.title": "About Veltharia",
      "about.body": "This guide explains how to explore the website, find the lore of each house and city, and contact the realm’s administration.",
      "contact.title": "Support & Contact",
      "contact.body": "For questions, corrections or assistance, contact the Veltharia administration through your community’s official contact channel.",
      "notfound": "This page could not be found.",
      "back": "Return home",
      "admin": "Admin access"
    },

    fa: {
      "nav.home": "خانه",
      "nav.world": "دنیای ما",
      "nav.families": "خاندان‌ها",
      "nav.cities": "شهرها",
      "nav.profiles": "پروفایل‌ها",
      "nav.about": "درباره",
      "nav.contact": "پشتیبانی",
      "footer.note": "قلمرویی شکل‌گرفته از تبارها، خاطره‌ها و ستارگان.",
      "hero.eyebrow": "جهانی فراتر از جهانِ معمول",
      "hero.title": "جایی که میراث‌ها<br>از ستارگان ماندگارترند.",
      "hero.body": "به سرزمینی از خاندان‌های کهن، قدرت‌های پنهان و شهرهایی با پیشینه‌ای فراتر از حافظه قدم بگذارید.",
      "hero.cta": "کشف قلمرو",
      "home.families": "خاندان‌های بزرگ",
      "home.familiesText": "هر تبار، بخشی متفاوت از گذشته ولثاریا را در خود دارد.",
      "home.cities": "پنج شهر؛ یک قلمرو",
      "home.world": "کاوش در جهان ما",
      "families.title": "خاندان‌های بزرگ",
      "families.intro": "چهار تبار، چهار خاستگاه و تاریخی درهم‌تنیده.",
      "cities.title": "پنج شهر ولثاریا",
      "cities.intro": "با مکان‌هایی آشنا شوید که این قلمرو را شکل می‌دهند.",
      "enter": "ورود به خاندان",
      "read": "بیشتر بدانید",
      "world.title": "دنیای ولثاریا",
      "world.body": "ولثاریا قلمرویی است که بر پایه تاریخ‌های کهن، قدرت‌های به‌ارث‌رسیده و انتخاب‌های ساکنانش بنا شده است.",
      "profiles.title": "پروفایل‌ها",
      "profiles.body": "پس از اتصال سامانه پروفایل اعضا، اطلاعات کاربران از این بخش نمایش داده خواهد شد.",
      "about.title": "درباره ولثاریا",
      "about.body": "این راهنما به شما کمک می‌کند در سایت جست‌وجو کنید، پیشینه خاندان‌ها و شهرها را بخوانید و با مدیریت قلمرو ارتباط بگیرید.",
      "contact.title": "پشتیبانی و ارتباط",
      "contact.body": "برای پرسش‌ها، اصلاح اطلاعات یا دریافت راهنمایی، از مسیر ارتباطی رسمی جامعه ولثاریا با مدیریت در تماس باشید.",
      "notfound": "این صفحه پیدا نشد.",
      "back": "بازگشت به خانه",
      "admin": "ورود مدیریت"
    }
  };

  const t = key => dictionaries[state.lang][key] || key;

  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  // DATA FROM SUPABASE
  const defaults = { families: state.families, cities: state.cities };
  let rows = [];
  const bucket = config.storageBucket || "site-media";
  const imageUrl = path => supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  const say = (fa, en) => state.lang === "fa" ? fa : en;

  function applyTheme(theme) {
    state.theme = { ...state.theme, ...theme };
    const css = document.documentElement.style;
    css.setProperty("--accent", state.theme.accent);
    css.setProperty("--silver", state.theme.silver);
    const hex = parseInt(String(state.theme.background).slice(1), 16);
    const dark = ((hex >> 16) + ((hex >> 8) & 255) + (hex & 255)) / 3 < 70;
    css.setProperty("--bg", dark ? state.theme.background : "#090810");
    document.body.classList.toggle("snow", !!state.theme.snow);
    const mark = document.querySelector(".brand-mark");
    if (mark) mark.innerHTML = `<img src="${esc(pic("logo"))}" alt="">`;
  }

  const pic = key => state.theme?.images?.[key] || `assets/${key}.jpg`;

  const palettes = {
    galaxy: ["#00010D", "#2D0140", "#A305A6"], violet: ["#0D012E", "#2D0160", "#C90AE4"],
    red: ["#340506", "#740107", "#9C0412"], blue: ["#020746", "#011480", "#0A40F9"],
    green: ["#11221F", "#0A563E", "#0CA46A"], orange: ["#110B0B", "#5A0E0B", "#EE8814"]
  };
  const pageDefaults = { velorian: "violet", caelvan: "orange", eldoria: "green", aureth: "blue", valeris: "red",
    cities: "galaxy", market: "blue" };

  function paintPage(path) {
    const key = ["families", "cities"].includes(path[0]) && path[1] ? path[1] : path[0];
    const name = state.theme.pages?.[key] || pageDefaults[key];
    const p = palettes[name];
    const art = key === "valeris" ? "city-valeris" : `theme-${name}`;
    applyTheme({});
    document.body.style.background = p
      ? `linear-gradient(rgba(0,0,0,.35), ${p[0]} 520px), url(assets/${art}.jpg) top center / max(100%, 780px) auto no-repeat, ${p[0]}`
      : "";
    if (p) {
      document.documentElement.style.setProperty("--accent", p[2]);
      document.documentElement.style.setProperty("--bg", p[0]);
    }
  }

  function hall() {
    const card = (type, x, sub) => `
      <a class="v-card" href="#/${type === "family" ? "families" : "cities"}/${esc(x.slug)}">
        <img src="${esc(x.image)}" alt="" onerror="this.src='assets/logo.jpg'">
        <b>${esc(x.name)}</b><small>${esc(sub || "")}</small>
      </a>`;
    const subs = { velorian: "Children of the Hollow Star", caelvan: "First Flame", eldoria: "First Dream",
      valeris: "The Capital", darkmoor: "The Stronghold", wardville: "The Noble City",
      lemoria: "The Azure Haven", elaron: "The Four Seasons" };
    const places = [["archives", "Royal Archives", "آرشیو سلطنتی"], ["academy", "The Academy", "آکادمی"],
      ["market", "The Marketplace", "فروشگاه"], ["bank", "Central Bank", "بانک مرکزی"], ["rewards", "Honours", "جایزه‌ها"], ["identity", "Identity Registry", "ثبت هویت و شناسنامه"], ["members", "Members", "اعضا"]];
    return `<div class="v-screen" data-tab="f">
      <section class="v-hero" style="background-image:url('${esc(pic("hero"))}')">
        <img class="v-logo" src="${esc(pic("logo"))}" alt=""><h1>VELTHARIA</h1><p>A WORLD BEYOND LEGACY.</p>
      </section>
      <nav class="v-tabs">${[["f", "خاندان‌ها", "Families"], ["c", "شهرها", "Cities"], ["p", "مکان‌ها", "Places"]].map(([id, fa, en], i) =>
        `<button class="${i ? "" : "on"}" onclick="this.parentNode.parentNode.dataset.tab='${id}';[...this.parentNode.children].forEach(b=>b.classList.toggle('on',b===this))">${say(fa, en)}</button>`).join("")}</nav>
      <div class="v-row f">${state.families.map(f => card("family", f, f.subtitle || subs[f.slug])).join("")}</div>
      <div class="v-row c">${state.cities.map(c => card("city", c, c.subtitle || subs[c.slug])).join("")}</div>
      <div class="v-row p">${places.map(([k, en, fa]) => `
        <a class="v-card" href="#/${k}"><img src="${esc(pic(k))}" alt=""><b>${say(fa, en)}</b></a>`).join("")}</div></div>`;
  }

  async function loadData() {
    if (!supabase) return;
    const [settings, content] = await Promise.all([
      supabase.from("site_settings").select("theme").eq("id", 1).maybeSingle(),
      supabase.from("site_content").select("*").order("sort_order")
    ]);
    if (settings.data) applyTheme(settings.data.theme);
    if (content.error) return;
    rows = content.data;
    buildLists();
  }

  function buildLists() {
    for (const [key, type] of [["families", "family"], ["cities", "city"]]) {
      const all = rows.filter(r => r.content_type === type);
      const pick = v => v?.[state.lang] || v?.en || v?.fa || "";
      state[key] = !all.length ? defaults[key] : all.filter(r => r.is_published).map(r => ({
        slug: r.slug,
        name: pick(r.title),
        subtitle: pick(r.subtitle),
        summary: pick(r.body),
        image: r.image_path ? imageUrl(r.image_path) : ""
      }));
      state[key] = state[key].map(x => ({ ...x,
        image: x.image && !x.image.includes("placeholder") ? x.image : type === "family" ? "assets/logo.jpg" : `assets/city-${x.slug}.jpg` }));
    }
  }

  // GENERAL WEBSITE

  function familyCard(f) {
    return `
      <article class="feature-card">
        <div class="card-image">
          <img src="${esc(f.image)}" alt="${esc(f.name)}">
        </div>
        <div class="card-copy">
          <p class="eyebrow">${esc(f.subtitle)}</p>
          <h3>${esc(f.name)}</h3>
          <p>${esc(f.summary)}</p>
          <a class="outline-button" href="#/families/${encodeURIComponent(f.slug)}">
            ${t("enter")} <span>↗</span>
          </a>
        </div>
      </article>
    `;
  }

  function cityCard(c) {
    return `
      <article class="city-card">
        ${c.image ? `<img src="${esc(c.image)}" alt="" style="width:100%">` : ""}
        <p class="eyebrow">${esc(c.subtitle)}</p>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.summary)}</p>
        <a href="#/cities/${encodeURIComponent(c.slug)}">
          ${t("read")} ↗
        </a>
      </article>
    `;
  }

  function home() {
    return `
      <section class="hero">
        <div class="hero-content">
          <p class="eyebrow">${t("hero.eyebrow")}</p>
          <h1>${t("hero.title")}</h1>
          <p class="hero-description">${t("hero.body")}</p>
          <a class="primary-button" href="#/world">
            ${t("hero.cta")} <span>↗</span>
          </a>
        </div>

        <div class="hero-ornament" aria-hidden="true">
          <div class="orbit orbit-one"></div>
          <div class="orbit orbit-two"></div>
          <div class="sigil">V</div>
          <span class="star star-a">✦</span>
          <span class="star star-b">✧</span>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading">
          <div>
            <p class="eyebrow">LINEAGES & LEGACIES</p>
            <h2>${t("home.families")}</h2>
            <p>${t("home.familiesText")}</p>
          </div>
          <a class="text-link" href="#/families">${t("read")} ↗</a>
        </div>
        <div class="family-grid">
          ${state.families.map(familyCard).join("")}
        </div>
      </section>

      <section class="content-section cities-preview">
        <div class="section-heading">
          <div>
            <p class="eyebrow">THE MAP OF VELTHARIA</p>
            <h2>${t("home.cities")}</h2>
          </div>
          <a class="text-link" href="#/cities">${t("read")} ↗</a>
        </div>
        <div class="city-grid">
          ${state.cities.slice(0, 3).map(cityCard).join("")}
        </div>
      </section>
    `;
  }

  function collection(title, intro, content) {
    return `
      <section class="page-intro">
        <p class="eyebrow">THE REALM OF VELTHARIA</p>
        <h1>${title}</h1>
        <p>${intro}</p>
      </section>
      ${content}
    `;
  }

  function detail(type, slug) {
    const list = type === "families"
      ? state.families
      : state.cities;

    const item = list.find(x => x.slug === slug);

    if (!item) return notFound();

    return `
      <section class="detail-page">
        <a class="back-link" href="#/${type}">
          ← ${type === "families" ? t("nav.families") : t("nav.cities")}
        </a>
        <p class="eyebrow">${esc(item.subtitle)}</p>
        <h1>${esc(item.name)}</h1>
        <div class="detail-rule"></div>
        <p class="detail-lead">${esc(item.summary)}</p>
        <div class="detail-placeholder">
          <span>✧</span>
          <p>
            ${state.lang === "fa"
              ? "محتوای کامل این بخش از پنل مدیریت قابل ویرایش خواهد بود."
              : "Full lore and page content will be editable from the admin panel."}
          </p>
        </div>
      </section>
    `;
  }

  function notFound() {
    return `
      <section class="page-intro">
        <h1>${t("notfound")}</h1>
        <a class="primary-button" href="#/">${t("back")}</a>
      </section>
    `;
  }

  // ADMIN LOGIN - MAGIC LINK

  function adminLogin(message = "") {
    return `
      <section class="admin-login">
        <div class="admin-login-card">
          <p class="eyebrow">VELTHARIA / PRIVATE AREA</p>

          <h1>
            ${state.lang === "fa" ? "ورود مدیریت" : "Administration"}
          </h1>

          <p>
            ${state.lang === "fa"
              ? "ایمیل حساب تأییدشده خود را وارد کنید. لینک ورود برای شما ارسال می‌شود."
              : "Enter your authorized email. A secure login link will be sent to you."}
          </p>

          <form id="loginForm">
            <label>
              ${state.lang === "fa" ? "ایمیل" : "Email"}
              <input
                name="email"
                type="email"
                autocomplete="email"
                required
              >
            </label>

            <button class="primary-button" type="submit">
              ${state.lang === "fa" ? "ارسال لینک ورود" : "Send login link"}
            </button>

            <p id="loginMessage" class="form-message">${esc(message)}</p>
          </form>

          <small>
            ${state.lang === "fa"
              ? "فقط حساب‌هایی که قبلاً توسط مالک تأیید شده‌اند امکان ورود دارند."
              : "Only previously authorized accounts can access this panel."}
          </small>
        </div>
      </section>
    `;
  }

  function wireLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", async e => {
      e.preventDefault();

      const email = new FormData(form).get("email").trim();
      const msg = document.getElementById("loginMessage");
      const button = form.querySelector('button[type="submit"]');

      if (!supabase) {
        msg.textContent = "Supabase configuration is missing.";
        return;
      }

      button.disabled = true;

      msg.textContent = state.lang === "fa"
        ? "در حال ارسال لینک ورود..."
        : "Sending login link...";

      try {
        const redirectUrl = window.location.origin + "/?auth=admin";

        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            shouldCreateUser: false,
            emailRedirectTo: redirectUrl
          }
        });

        if (error) {
          msg.textContent = error.message;
          button.disabled = false;
          return;
        }

        localStorage.setItem("veltharia-admin-login-pending", "1");

        msg.textContent = state.lang === "fa"
          ? "لینک ورود ارسال شد. ایمیل خود را بررسی کنید."
          : "Login link sent. Please check your email.";

        button.disabled = false;

      } catch (error) {
        msg.textContent = error.message || "An unexpected error occurred.";
        button.disabled = false;
      }
    });
  }

  // ADMIN PANEL

  async function renderAdmin() {
    if (!supabase) {
      app.innerHTML = adminLogin() + `
        <p class="setup-warning">
          ${state.lang === "fa"
            ? "اطلاعات پروژه Supabase در src/config.js کامل نیست."
            : "Supabase settings are missing from src/config.js."}
        </p>
      `;
      wireLogin();
      return;
    }

    const {
      data: { session },
      error: sessionError
    } = await supabase.auth.getSession();

    if (sessionError) {
      app.innerHTML = `
        <section class="page-intro">
          <h1>Authentication error</h1>
          <p>${esc(sessionError.message)}</p>
        </section>
      `;
      return;
    }

    if (!session) {
      app.innerHTML = adminLogin();
      wireLogin();
      return;
    }

    const { data: profile, error } = await supabase
      .from("admin_profiles")
      .select("role, permissions, display_name")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (error) {
      app.innerHTML = `
        <section class="page-intro">
          <h1>
            ${state.lang === "fa"
              ? "خطا در بررسی دسترسی"
              : "Authorization error"}
          </h1>
          <p>${esc(error.message)}</p>
          <a href="#/admin">${state.lang === "fa" ? "تلاش دوباره" : "Try again"}</a>
        </section>
      `;
      return;
    }

    if (!profile) {
      await supabase.auth.signOut();

      app.innerHTML = `
        <section class="page-intro">
          <h1>
            ${state.lang === "fa"
              ? "دسترسی تأیید نشده"
              : "Access not authorized"}
          </h1>
          <p>
            ${state.lang === "fa"
              ? "این حساب در فهرست مدیران مجاز نیست."
              : "This account is not on the authorized admin list."}
          </p>
          <a href="#/admin">${state.lang === "fa" ? "بازگشت" : "Return"}</a>
        </section>
      `;
      return;
    }

    const isOwner = profile.role === "owner";

    app.innerHTML = `
      <section class="admin-shell">

        <aside class="admin-sidebar">
          <p class="eyebrow">VELTHARIA CMS</p>

          <h2>
            ${state.lang === "fa" ? "پنل مدیریت" : "Admin panel"}
          </h2>

          <p>${esc(profile.display_name || session.user.email)}</p>

          <button class="admin-nav active" data-panel="overview">
            ${state.lang === "fa" ? "نمای کلی" : "Overview"}
          </button>

          <button class="admin-nav" data-panel="content">
            ${state.lang === "fa" ? "محتوا و صفحات" : "Content & pages"}
          </button>

          <button class="admin-nav" data-panel="media">
            ${state.lang === "fa" ? "رسانه و تصاویر" : "Media library"}
          </button>

          <button class="admin-nav" data-panel="theme">
            ${state.lang === "fa" ? "قالب و رنگ‌ها" : "Theme & colors"}
          </button>

          ${isOwner ? `
            <button class="admin-nav" data-panel="admins">
              ${state.lang === "fa" ? "مدیران و دسترسی‌ها" : "Admins & permissions"}
            </button>
          ` : ""}

          <button id="signOut" class="admin-nav signout">
            ${state.lang === "fa" ? "خروج" : "Sign out"}
          </button>
        </aside>

        <div class="admin-main">
          <div class="admin-top">
            <span>
              ${state.lang === "fa" ? "خوش آمدید" : "Welcome"},
              ${esc(profile.display_name || "")}
            </span>

            <span class="role-pill">${esc(profile.role)}</span>
          </div>

          <div id="adminPanel">
            ${overviewPanel()}
          </div>
        </div>

      </section>
    `;

    document.querySelectorAll(".admin-nav[data-panel]")
      .forEach(button => {
        button.addEventListener("click", () => {
          document.querySelectorAll(".admin-nav")
            .forEach(x => x.classList.remove("active"));

          button.classList.add("active");

          const panel = button.dataset.panel;

          document.getElementById("adminPanel").innerHTML =
            panel === "overview" ? overviewPanel() :
            panel === "theme" ? themePanel() :
            panel === "media" ? mediaPanel() :
            panel === "admins" && isOwner ? adminsPanel() :
            contentPanel();

          wireAdminPanel(profile);
        });
      });

    document.getElementById("signOut")
      .addEventListener("click", async () => {
        await supabase.auth.signOut();
        localStorage.removeItem("veltharia-admin-login-pending");
        location.hash = "#/admin";
        await render();
      });

    wireAdminPanel(profile);
  }

  function overviewPanel() {
    return `
      <h1>${state.lang === "fa" ? "نمای کلی" : "Overview"}</h1>

      <p class="muted">
        ${state.lang === "fa"
          ? "مرکز کنترل محتوای قلمرو."
          : "Your control center for the realm's content."}
      </p>

      <div class="admin-stats">
        <div><strong>03</strong><span>Families</span></div>
        <div><strong>05</strong><span>Cities</span></div>
        <div><strong>∞</strong><span>Possibilities</span></div>
      </div>

      <div class="admin-note">
        ${state.lang === "fa"
          ? "پنل مدیریت ولثاریا."
          : "Veltharia administration panel."}
      </div>
    `;
  }

  function themePanel() {
    return `
      <h1>${state.lang === "fa" ? "قالب و رنگ‌ها" : "Theme & colors"}</h1>

      <p class="muted">
        ${state.lang === "fa"
          ? "رنگ‌های اصلی را برای پیش‌نمایش تغییر دهید."
          : "Adjust the core palette for a preview."}
      </p>

      <div class="theme-form">
        <label>
          Accent
          <input id="accentColor" type="color" value="${state.theme.accent}">
        </label>

        <label>
          Silver
          <input id="silverColor" type="color" value="${state.theme.silver}">
        </label>

        <label>
          Background
          <input id="backgroundColor" type="color" value="${state.theme.background}">
        </label>

        <button id="applyTheme" class="primary-button">
          ${say("ذخیره تم", "Save theme")}
        </button>
        <button id="xmas" type="button">🎄 Christmas</button>
        <label><input id="snow" type="checkbox" ${state.theme.snow ? "checked" : ""}> ${say("بارش برف", "Snow")}</label>
        ${Object.keys(pageDefaults).map(k => `<label>${k}<select data-page="${k}">${Object.keys(palettes).map(n =>
          `<option ${(state.theme.pages?.[k] || pageDefaults[k]) === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>`).join("")}
        ${["logo", "gate", "hero", "archives", "academy", "market", "members", "bank", "rewards", "identity"].map(k =>
          `<label>${k}<input type="file" accept="image/*" data-img="${k}"></label>`).join("")}
        <p id="themeMessage" class="form-message"></p>
      </div>
    `;
  }

  function mediaPanel() {
    return `
      <h1>${state.lang === "fa" ? "کتابخانه تصاویر" : "Media library"}</h1>

      <p class="muted">
        ${state.lang === "fa"
          ? "تصاویر را در فضای ذخیره‌سازی سایت بارگذاری کنید."
          : "Upload images to the site's storage bucket."}
      </p>

      <form id="uploadForm" class="upload-box">
        <input type="file" name="media" accept="image/*" required>

        <button class="primary-button">
          ${state.lang === "fa" ? "بارگذاری تصویر" : "Upload image"}
        </button>
      </form>

      <p id="uploadMessage" class="form-message"></p>
      <div id="mediaList"></div>
    `;
  }

  function contentPanel() {
    const input = (name, label) => `<label>${label}<input name="${name}"></label>`;
    return `
      <h1>${say("کارت‌ها", "Cards")}</h1>
      <form id="cardForm" class="theme-form">
        <label>${say("نوع", "Type")}
          <select name="type"><option value="family">Family</option><option value="city">City</option></select>
        </label>
        <label>slug (english)<input name="slug" required pattern="[a-z0-9-]+"></label>
        ${input("title", "Name")}
        ${input("sub_fa", "زیرعنوان فارسی")}${input("sub_en", "Subtitle")}
        ${input("body_fa", "توضیح فارسی")}${input("body_en", "Description")}
        <label>${say("ترتیب", "Order")}<input name="sort" type="number" value="0"></label>
        <label>${say("عکس", "Image")}<input name="image" type="file" accept="image/*"></label>
        <label><input name="published" type="checkbox" checked> ${say("نمایش در سایت", "Published")}</label>
        <button class="primary-button">${say("ذخیره", "Save")}</button>
      </form>
      <p id="cardMessage" class="form-message"></p>
      ${rows.filter(r => r.content_type === "family" || r.content_type === "city").map(r => `
        <p>${esc(r.content_type)}: ${esc(r.title?.en || r.slug)}
          <button data-edit="${r.id}">${say("ویرایش", "Edit")}</button>
          <button data-del="${r.id}">${say("حذف", "Delete")}</button>
        </p>`).join("")}
    `;
  }

  function wireContent(profile) {
    const form = document.getElementById("cardForm");
    if (!form) return;
    const msg = document.getElementById("cardMessage");
    const reload = async () => {
      await loadData();
      document.getElementById("adminPanel").innerHTML = contentPanel();
      wireContent(profile);
    };

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const d = new FormData(form);
      const type = d.get("type");
      const slug = d.get("slug");
      const row = {
        content_type: type,
        slug,
        title: { en: d.get("title"), fa: d.get("title") },
        subtitle: { en: d.get("sub_en"), fa: d.get("sub_fa") },
        body: { en: d.get("body_en"), fa: d.get("body_fa") },
        sort_order: Number(d.get("sort")),
        is_published: d.get("published") === "on"
      };
      const file = d.get("image");
      msg.textContent = "...";
      if (file?.size) {
        const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
        const { error } = await supabase.storage.from(bucket).upload(path, file);
        if (error) { msg.textContent = error.message; return; }
        row.image_path = path;
      }
      const { error } = await supabase.from("site_content")
        .upsert(row, { onConflict: "content_type,slug" });
      if (error) { msg.textContent = error.message; return; }
      await reload();
    });

    document.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => {
      const r = rows.find(x => x.id === b.dataset.edit);
      const f = form.elements;
      f.type.value = r.content_type;
      f.slug.value = r.slug;
      f.title.value = r.title?.en || "";
      f.sub_fa.value = r.subtitle?.fa || "";
      f.sub_en.value = r.subtitle?.en || "";
      f.body_fa.value = r.body?.fa || "";
      f.body_en.value = r.body?.en || "";
      f.sort.value = r.sort_order;
      f.published.checked = r.is_published;
      form.scrollIntoView();
    });

    document.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => {
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = say("مطمئنی؟", "Sure?"); return; }
      const { error } = await supabase.from("site_content").delete().eq("id", b.dataset.del);
      if (error) { msg.textContent = error.message; return; }
      await reload();
    });
  }

  function adminsPanel() {
    return `
      <h1>${state.lang === "fa" ? "مدیران و دسترسی‌ها" : "Admins & permissions"}</h1>

      <p class="muted">
        ${state.lang === "fa"
          ? "فقط مالک اصلی می‌تواند مدیران را مجاز کند."
          : "Only the owner can authorize administrators."}
      </p>

      <div class="admin-note">
        ${state.lang === "fa"
          ? "مدیریت نقش‌ها و مجوزها نیازمند عملیات امن دیتابیس است."
          : "Role and permission management requires secure database operations."}
      </div>
    `;
  }

  function wireAdminPanel(profile) {
    const apply = document.getElementById("applyTheme");

    if (apply) {
      document.querySelectorAll("[data-page]").forEach(sel => sel.onchange = () => {
        state.theme.pages = { ...state.theme.pages, [sel.dataset.page]: sel.value };
      });
      document.getElementById("snow").onchange = e => applyTheme({ snow: e.target.checked });
      document.querySelectorAll("[data-img]").forEach(input => input.onchange = async () => {
        const file = input.files[0];
        const msg = document.getElementById("themeMessage");
        if (!file) return;
        const path = `${Date.now()}-${input.dataset.img}.${file.name.split(".").pop()}`;
        const { error } = await supabase.storage.from(bucket).upload(path, file);
        if (error) { msg.textContent = error.message; return; }
        applyTheme({ images: { ...state.theme.images, [input.dataset.img]: imageUrl(path) } });
        msg.textContent = say("آپلود شد؛ حالا «ذخیره تم» را بزن", "Uploaded. Now press Save theme");
      });
      document.getElementById("xmas").onclick = () => {
        document.getElementById("accentColor").value = "#c0392b";
        document.getElementById("silverColor").value = "#f4e9c8";
        document.getElementById("backgroundColor").value = "#07150f";
      };

      apply.addEventListener("click", async () => {
        applyTheme({
          accent: document.getElementById("accentColor").value,
          silver: document.getElementById("silverColor").value,
          background: document.getElementById("backgroundColor").value
        });
        const { data, error } = await supabase.from("site_settings")
          .update({ theme: state.theme }).eq("id", 1).select();
        document.getElementById("themeMessage").textContent =
          error ? error.message : data.length ? say("ذخیره شد", "Saved") : say("دسترسی نداری", "Not allowed");
      });
    }

    wireContent(profile);

    const upload = document.getElementById("uploadForm");

    if (upload) {
      upload.addEventListener("submit", async e => {
        e.preventDefault();

        if (
          profile.role !== "owner" &&
          !profile.permissions?.media
        ) {
          return;
        }

        const file = new FormData(upload).get("media");
        const msg = document.getElementById("uploadMessage");

        if (!file || !supabase) return;

        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const path = `${Date.now()}-${safeName}`;

        const { error } = await supabase.storage
          .from(config.storageBucket || "site-media")
          .upload(path, file, { upsert: false });

        msg.textContent = error
          ? error.message
          : (
              state.lang === "fa"
                ? "تصویر بارگذاری شد. برای نمایش عمومی، مسیر فایل را به محتوای مربوط متصل کنید."
                : "Image uploaded. Link its storage path to the relevant content."
            );
      });
    }
  }

  // ROUTING

  async function render() {
    const path = decodeURIComponent(
      location.hash.replace(/^#\/?/, "")
    ).split("/").filter(Boolean);

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";

    const languageToggle = document.getElementById("languageToggle");

    if (languageToggle) {
      languageToggle.textContent = state.lang === "fa" ? "EN" : "FA";
    }

    buildLists();
    paintPage(path);

    if (path[0] === "admin") {
      await renderAdmin();
      return;
    }

    document.body.classList.toggle("gate", !path.length);
    document.body.classList.toggle("home", path[0] === "home");

    if (!path.length) {
      app.innerHTML = `<section class="v-gate"><img src="${esc(pic("gate"))}" alt="Veltharia">
        <div class="v-mark"><img class="v-logo" src="${esc(pic("logo"))}" alt=""><h1>VELTHARIA</h1></div>
        <a class="v-btn" href="#/home">${say("ورود به ولثاریا", "Enter Veltharia")}</a></section>`;
    } else if (path[0] === "home") {
      app.innerHTML = hall();
    } else if (["archives", "academy", "market", "members", "bank", "rewards", "identity"].includes(path[0])) {
      app.innerHTML = collection(path[0].toUpperCase(), say("به‌زودی…", "Coming soon…"), `<img class="v-banner" src="${esc(pic(path[0]))}" alt="">`);
    } else if (path[0] === "families" && path[1]) {
      app.innerHTML = detail("families", path[1]);
    } else if (path[0] === "cities" && path[1]) {
      app.innerHTML = detail("cities", path[1]);
    } else if (path[0] === "families") {
      app.innerHTML = collection(
        t("families.title"),
        t("families.intro"),
        `<div class="family-grid">${state.families.map(familyCard).join("")}</div>`
      );
    } else if (path[0] === "cities") {
      app.innerHTML = collection(
        t("cities.title"),
        t("cities.intro"),
        `<div class="city-grid">${state.cities.map(cityCard).join("")}</div>`
      );
    } else if (path[0] === "world") {
      app.innerHTML = collection(
        t("world.title"),
        t("world.body"),
        `<div class="world-panel"><span class="world-symbol">V</span><p>THE CHRONICLES OF VELTHARIA</p></div>`
      );
    } else if (path[0] === "profiles") {
      app.innerHTML = collection(t("profiles.title"), t("profiles.body"), "");
    } else if (path[0] === "about") {
      app.innerHTML = collection(t("about.title"), t("about.body"), "");
    } else if (path[0] === "contact") {
      app.innerHTML = collection(t("contact.title"), t("contact.body"), "");
    } else {
      app.innerHTML = notFound();
    }

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (t(key)) el.textContent = t(key);
    });
  }

  // LANGUAGE AND MENU

  const languageToggle = document.getElementById("languageToggle");

  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      state.lang = state.lang === "fa" ? "en" : "fa";
      localStorage.setItem("veltharia-lang", state.lang);
      render();
    });
  }

  const menuToggle = document.getElementById("menuToggle");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      document.getElementById("mainNav")?.classList.toggle("open");
    });
  }

  window.addEventListener("hashchange", render);

  // AUTH CALLBACK AND INITIAL LOAD

  async function startApp() {
    applyTheme({});
    if (supabase) {
      // Wait for Supabase to process the email confirmation callback.
      const { data, error } = await supabase.auth.getSession();

      const params = new URLSearchParams(window.location.search);

      const shouldOpenAdmin =
        params.get("auth") === "admin" ||
        localStorage.getItem("veltharia-admin-login-pending") === "1";

      if (shouldOpenAdmin) {
        localStorage.removeItem("veltharia-admin-login-pending");

        // Remove the callback query from the address bar.
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname
        );

        if (!location.hash) {
          location.hash = "#/admin";
        }
      }

      if (error) {
        console.error("Supabase session error:", error.message);
      }

      // If the user returned from the email link, open the admin panel.
      if (shouldOpenAdmin && data?.session) {
        location.hash = "#/admin";
      }
    }

    await loadData();
    await render();
  }

  startApp();
})();
