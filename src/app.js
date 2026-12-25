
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
        slug: "calvin",
        name: "Calvin",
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
      "families.intro": "Three lineages. Three origins. One intertwined history.",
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
      "families.intro": "سه تبار، سه خاستگاه و تاریخی درهم‌تنیده.",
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

  const app = document.getElementById("app");

  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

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

  // ADMIN LOGIN - EMAIL OTP

  function adminLogin() {
    return `
      <section class="admin-login">
        <div class="admin-login-card">
          <p class="eyebrow">VELTHARIA / PRIVATE AREA</p>

          <h1>
            ${state.lang === "fa" ? "ورود مدیریت" : "Administration"}
          </h1>

          <p>
            ${state.lang === "fa"
              ? "برای دریافت کد ورود، ایمیل حساب تأییدشده خود را وارد کنید."
              : "Enter your authorized email to receive a login code."}
          </p>

          <form id="loginForm">
            <label>
              ${state.lang === "fa" ? "ایمیل" : "Email"}
              <input
                name="email"
                type="email"
                autocomplete="username"
                required
              >
            </label>

            <button class="primary-button" type="submit">
              ${state.lang === "fa" ? "ارسال کد ورود" : "Send login code"}
            </button>

            <p id="loginMessage" class="form-message"></p>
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

  function otpVerification(email) {
    return `
      <section class="admin-login">
        <div class="admin-login-card">
          <p class="eyebrow">VELTHARIA / VERIFICATION</p>

          <h1>
            ${state.lang === "fa" ? "تأیید کد ورود" : "Verify your code"}
          </h1>

          <p>
            ${state.lang === "fa"
              ? `کد ارسال‌شده به ${esc(email)} را وارد کنید.`
              : `Enter the code sent to ${esc(email)}.`}
          </p>

          <form id="otpForm">
            <label>
              ${state.lang === "fa" ? "کد یک‌بارمصرف" : "One-time code"}
              <input
                id="otpCode"
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="6"
                required
              >
            </label>

            <button class="primary-button" type="submit">
              ${state.lang === "fa" ? "تأیید و ورود" : "Verify & Enter"}
            </button>

            <button id="resendOtp" class="admin-nav" type="button">
              ${state.lang === "fa" ? "ارسال دوباره کد" : "Resend code"}
            </button>

            <p id="otpMessage" class="form-message"></p>
          </form>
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
        ? "در حال ارسال کد..."
        : "Sending code...";

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false
        }
      });

      if (error) {
        msg.textContent = error.message;
        button.disabled = false;
        return;
      }

      app.innerHTML = otpVerification(email);
      wireOtp(email);
    });
  }

  function wireOtp(email) {
    const form = document.getElementById("otpForm");
    if (!form) return;

    form.addEventListener("submit", async e => {
      e.preventDefault();

      const token = document.getElementById("otpCode").value.trim();
      const msg = document.getElementById("otpMessage");
      const button = form.querySelector('button[type="submit"]');

      if (!supabase) {
        msg.textContent = "Supabase configuration is missing.";
        return;
      }

      button.disabled = true;
      msg.textContent = state.lang === "fa"
        ? "در حال بررسی کد..."
        : "Verifying code...";

      const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: "email"
      });

      if (error) {
        msg.textContent = error.message;
        button.disabled = false;
        return;
      }

      await renderAdmin();
    });

    document.getElementById("resendOtp").addEventListener("click", async () => {
      const msg = document.getElementById("otpMessage");

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false
        }
      });

      msg.textContent = error
        ? error.message
        : (state.lang === "fa"
            ? "کد جدید ارسال شد."
            : "A new code has been sent.");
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

    if (error || !profile) {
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
              ? "حساب شما در فهرست مدیران مجاز نیست."
              : "Your account is not on the authorized admin list."}
          </p>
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
          ${state.lang === "fa" ? "اعمال پیش‌نمایش" : "Apply preview"}
        </button>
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
    return `
      <h1>${state.lang === "fa" ? "محتوا و صفحات" : "Content & pages"}</h1>

      <p class="muted">
        ${state.lang === "fa"
          ? "مدیریت خاندان‌ها، شهرها و صفحات در ماژول بعدی تکمیل می‌شود."
          : "Family, city and page editing forms will be connected in a later CMS module."}
      </p>

      <div class="admin-note">
        ${state.lang === "fa"
          ? "ساختار پایه آماده است؛ فرم‌های ویرایش هنوز کامل نشده‌اند."
          : "The basic structure is ready; editing forms are not yet complete."}
      </div>
    `;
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
      apply.addEventListener("click", () => {
        if (profile.role !== "owner" && !profile.permissions?.theme) {
          return;
        }

        state.theme = {
          accent: document.getElementById("accentColor").value,
          silver: document.getElementById("silverColor").value,
          background: document.getElementById("backgroundColor").value
        };

        document.documentElement.style.setProperty(
          "--accent",
          state.theme.accent
        );

        document.documentElement.style.setProperty(
          "--silver",
          state.theme.silver
        );

        document.documentElement.style.setProperty(
          "--bg",
          state.theme.background
        );
      });
    }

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

    if (path[0] === "admin") {
      await renderAdmin();
      return;
    }

    if (!path.length) {
      app.innerHTML = home();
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

  document.getElementById("languageToggle")
    .addEventListener("click", () => {
      state.lang = state.lang === "fa" ? "en" : "fa";
      localStorage.setItem("veltharia-lang", state.lang);
      render();
    });

  document.getElementById("menuToggle")
    .addEventListener("click", () => {
      document.getElementById("mainNav").classList.toggle("open");
    });

  window.addEventListener("hashchange", render);

  render();
})();
