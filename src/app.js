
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
