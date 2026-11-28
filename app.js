const STORAGE = {
  user: "teaDveseliUser",
  users: "teaDveseliUsers",
  favorites: "teaDveseliFavorites",
  photo: "teaDveseliPhoto",
  teas: "teaDveseliTeas"
};

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.users) || "[]");
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE.users, JSON.stringify(users));
}

function getUser() {
  const current = JSON.parse(localStorage.getItem(STORAGE.user) || "null");

  if (!current) return null;

  const exists = getUsers().some(
    user => String(user.id) === String(current.id)
  );

  if (!exists) {
    localStorage.removeItem(STORAGE.user);
    return null;
  }

  return current;
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE.user, JSON.stringify({
    id: user.id,
    name: user.name
  }));
}

function getFavorites() {
  try {
    const favorites = JSON.parse(
      localStorage.getItem(STORAGE.favorites) || "[]"
    );

    if (!Array.isArray(favorites)) return [];

    return [...new Set(favorites.map(id => String(id)))];
  } catch (error) {
    return [];
  }
}

function setFavorites(value) {
  const favorites = [...new Set(value.map(id => String(id)))];

  localStorage.setItem(
    STORAGE.favorites,
    JSON.stringify(favorites)
  );
}

function isLogged() {
  return !!getUser();
}

function getTeas() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE.teas) || "null"
    );

    return Array.isArray(saved) ? saved : TEAS;
  } catch (error) {
    return TEAS;
  }
}

function findTea(id) {
  return getTeas().find(
    tea => String(tea.id) === String(id)
  );
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function toast(message) {
  let element = $("#toast");

  if (!element) {
    element = document.createElement("div");
    element.id = "toast";
    element.className = "toast";
    document.body.appendChild(element);
  }

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(window.__toast);

  window.__toast = setTimeout(() => {
    element.classList.remove("show");
  }, 2600);
}

function openModal(id) {
  const modal = $("#" + id);

  if (modal) {
    modal.classList.remove("hidden");
  }
}

function closeModal(modal) {
  if (modal) {
    modal.classList.add("hidden");
  }
}

function updateHeader() {
  const user = getUser();

  const login = $("#loginButton");
  const profile = $("#profileButton");
  const userName = $("#userName");

  if (login) {
    login.classList.toggle("hidden", !!user);
  }

  if (profile) {
    profile.classList.toggle("hidden", !user);

    if (user) {
      profile.textContent = user.name || "Mans profils";
    }
  }

  if (userName) {
    userName.textContent = user?.name || "";
  }
}

function cardTemplate(tea, compact = false) {
  const favorites = getFavorites();
  const favorite = favorites.includes(String(tea.id));

  return `
    <article class="teaCard ${compact ? "compact" : ""}" data-id="${esc(tea.id)}">

      <a class="teaImageLink" href="tea.html?id=${encodeURIComponent(tea.id)}">
        <img
          src="${esc(tea.image)}"
          alt="${esc(tea.name)}"
          onerror="this.src='images/green.svg'"
        >
      </a>

      <button
        class="heart ${favorite ? "active" : ""}"
        data-favorite="${esc(tea.id)}"
        aria-label="Saglabāt ${esc(tea.name)}"
      >${favorite ? "♥" : "♡"}</button>

      <div class="teaCardBody">
        <span class="tag ${esc(tea.type)}">${esc(tea.typeLabel)}</span>

        <a href="tea.html?id=${encodeURIComponent(tea.id)}">
          <h3>${esc(tea.name)}</h3>
        </a>

        <p>${esc(tea.typeLabel)} · ${esc(tea.origin)}</p>
      </div>

    </article>
  `;
}

function bindFavoriteButtons() {
  $$("[data-favorite]").forEach(button => {

    // Neļauj vienai pogai pievienot vairākus klikšķu notikumus
    if (button.dataset.favoriteBound === "true") return;

    button.dataset.favoriteBound = "true";

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();

      toggleFavorite(button.dataset.favorite);
    });

  });
}

function toggleFavorite(id) {
  if (!isLogged()) {
    openModal("registerModal");
    toast("Lai saglabātu tēju, vispirms izveido kontu.");
    return;
  }

  id = String(id);

  const favorites = getFavorites();
  const index = favorites.indexOf(id);

  if (index !== -1) {
    favorites.splice(index, 1);
    toast("Tēja noņemta no izlases.");
  } else {
    favorites.push(id);
    toast("Tēja pievienota izlasei.");
  }

  setFavorites(favorites);

  renderCurrentPage();
}

function renderHome() {
  const grid = $("#homeGrid");

  if (grid) {
    grid.innerHTML = getTeas()
      .slice(0, 4)
      .map(tea => cardTemplate(tea))
      .join("");

    bindFavoriteButtons();
  }

  const savedSection = $("#savedHomeSection");
  const savedGrid = $("#savedHomeGrid");

  const favorites = getFavorites();

  const saved = getTeas()
    .filter(tea => favorites.includes(String(tea.id)))
    .slice(0, 3);

  if (savedSection && savedGrid) {
    const show = isLogged() && saved.length > 0;

    savedSection.classList.toggle("hidden", !show);

    savedGrid.innerHTML = show
      ? saved.map(tea => cardTemplate(tea, true)).join("")
      : "";

    bindFavoriteButtons();
  }
}

function renderCatalog() {
  const grid = $("#catalogGrid");

  if (!grid) return;

  const search = ($("#searchTea")?.value || "")
    .trim()
    .toLowerCase();

  const type = $("#typeFilter")?.value || "all";

  const teas = getTeas().filter(tea => {
    const matchesType = type === "all" || tea.type === type;

    const searchableText = [
      tea.name,
      tea.typeLabel,
      tea.origin,
      tea.region,
      tea.taste
    ].join(" ").toLowerCase();

    return matchesType &&
      (!search || searchableText.includes(search));
  });

  const title = $("#catalogTitle");

  if (title) {
    title.textContent = TYPE_NAMES[type] || "Tējas katalogs";
  }

  const count = $("#catalogCount");

  if (count) {
    count.textContent = `${teas.length} ${
      teas.length === 1 ? "tēja" : "tējas"
    }`;
  }

  grid.innerHTML = teas.length
    ? teas.map(tea => cardTemplate(tea)).join("")
    : `
      <div class="emptyState">
        Nekas netika atrasts. Pamēģini citu meklējumu.
      </div>
    `;

  bindFavoriteButtons();

  $$(".categoryBtn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.type === type
    );
  });
}

function renderFavorites() {
  const grid = $("#favoriteGrid");

  if (!grid) return;

  if (!isLogged()) {
    grid.innerHTML = `
      <div class="emptyState">
        <h3>Izlase ir pieejama pēc reģistrācijas</h3>
        <p>Izveido kontu, lai saglabātu tējas un redzētu tās šeit.</p>

        <button class="btn primary" data-open-register>
          Izveidot kontu
        </button>
      </div>
    `;

    $("[data-open-register]", grid)?.addEventListener("click", () => {
      openModal("registerModal");
    });

    return;
  }

  const favorites = getFavorites();

  const teas = getTeas().filter(tea =>
    favorites.includes(String(tea.id))
  );

  if (teas.length > 0) {
    grid.innerHTML = teas
      .map(tea => cardTemplate(tea))
      .join("");
  } else {
    grid.innerHTML = `
      <div class="emptyState">
        <h3>Izlase pagaidām ir tukša</h3>
        <p>Atver katalogu un nospied sirsniņu pie tējas, kuru vēlies saglabāt.</p>
        <a class="btn primary" href="teas.html">Atvērt katalogu</a>
      </div>
    `;
  }

  bindFavoriteButtons();
}

function renderDetail() {
  const box = $("#teaDetail");

  if (!box) return;

  const id = new URLSearchParams(location.search).get("id");

  const tea = findTea(id) || getTeas()[0];

  if (!tea) {
    box.innerHTML = `<p>Tēja nav atrasta.</p>`;
    return;
  }

  document.title = `${tea.name} — Tēja ar dvēseli`;
  document.body.dataset.theme = tea.type;

  const favorite = getFavorites().includes(String(tea.id));

  box.innerHTML = `
    <a class="backLink" href="teas.html">← Atpakaļ uz katalogu</a>

    <section class="detailHero">

      <div class="detailImage">
        <img
          src="${esc(tea.image)}"
          alt="${esc(tea.name)}"
          onerror="this.src='images/green.svg'"
        >
      </div>

      <div class="detailMain">

        <span class="tag ${esc(tea.type)}">${esc(tea.typeLabel)}</span>

        <div class="detailTitleRow">

          <div>
            <h1>${esc(tea.name)}</h1>
            <p class="lead">${esc(tea.typeLabel)} · ${esc(tea.origin)}</p>
          </div>

          <button
            class="bigHeart ${favorite ? "active" : ""}"
            data-favorite="${esc(tea.id)}"
          >
            ${favorite ? "♥" : "♡"}
          </button>

        </div>

        <div class="quickFacts">
          <div>
            <span>🌿</span>
            <b>Izcelsmes valsts</b>
            <small>${esc(tea.origin)}</small>
          </div>

          <div>
            <span>🍃</span>
            <b>Tējas veids</b>
            <small>${esc(tea.typeLabel)}</small>
          </div>

          <div>
            <span>◌</span>
            <b>Garša</b>
            <small>${esc(tea.taste)}</small>
          </div>

          <div>
            <span>♨</span>
            <b>Pagatavošana</b>
            <small>${esc(tea.brewing)}</small>
          </div>
        </div>

      </div>
    </section>

    <section class="detailGrid">

      <div class="detailText">

        <h2>Apraksts</h2>
        <p>${esc(tea.taste)} ${esc(tea.effects)}</p>

        <h2>Izcelsme</h2>
        <p>${esc(tea.name)} ir saistīta ar ${esc(tea.region)}, ${esc(tea.origin)}.</p>

        <h2>Kā tā top?</h2>
        <p>${esc(tea.production)}</p>

      </div>

      <aside class="brewBox">
        <h3>Pagatavošana</h3>
        <p>${esc(tea.brewing)}</p>

        <button class="btn primary full" data-favorite="${esc(tea.id)}">
          ${favorite ? "♥ Saglabāts izlasē" : "♡ Pievienot izlasei"}
        </button>
      </aside>

    </section>
  `;

  bindFavoriteButtons();

  const similar = $("#similarGrid");

  if (similar) {
    similar.innerHTML = getTeas()
      .filter(item =>
        String(item.id) !== String(tea.id) &&
        item.type === tea.type
      )
      .slice(0, 3)
      .map(item => cardTemplate(item, true))
      .join("");

    bindFavoriteButtons();
  }
}

function renderProfile() {
  const user = getUser();

  const name = $("#profilePageName");
  const sideName = $("#profileSideName");

  if (name) {
    name.textContent = user?.name || "Viesis";
  }

  if (sideName) {
    sideName.textContent = user?.name || "Viesis";
  }

  const email = $("#profilePageEmail");

  if (email) {
    email.textContent = "—";
  }

  const photo = localStorage.getItem(STORAGE.photo);
  const image = $("#profilePagePhoto");

  if (image) {
    image.src = photo || "images/logo.svg";
  }

  const favoriteCount = $("#profileFavCount");

  if (favoriteCount) {
    favoriteCount.textContent = getFavorites().length;
  }
}

function renderCurrentPage() {
  updateHeader();
  renderHome();
  renderCatalog();
  renderFavorites();
  renderDetail();
  renderProfile();
}

function setupNavigation() {
  $$("[data-open-register]").forEach(button => {
    button.addEventListener("click", () => {
      openModal("registerModal");
    });
  });

  $$("[data-open-login]").forEach(button => {
    button.addEventListener("click", () => {
      openModal("loginModal");
    });
  });

  $("#loginButton")?.addEventListener("click", () => {
    openModal("loginModal");
  });

  $("#profileButton")?.addEventListener("click", () => {
    location.href = "profile.html";
  });

  $$("[data-close]").forEach(element => {
    element.addEventListener("click", () => {
      closeModal(element.closest(".modal"));
    });
  });

  $$(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      $$(".modal").forEach(closeModal);
    }
  });
}

function setupAuth() {
  $("#registerForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#regName")?.value.trim();
    const password = $("#regPassword")?.value.trim();
    const passwordRepeat = $("#regPasswordRepeat")?.value.trim();

    if (!name || !password || !passwordRepeat) {
      toast("Aizpildi visus laukus.");
      return;
    }

    if (!/^[0-9]+$/.test(password)) {
      toast("Parole drīkst sastāvēt tikai no cipariem.");
      return;
    }

    if (password !== passwordRepeat) {
      toast("Paroles nesakrīt.");
      return;
    }

    const users = getUsers();

    if (users.some(user =>
      user.name.toLowerCase() === name.toLowerCase()
    )) {
      toast("Šāds lietotājvārds jau ir aizņemts.");
      return;
    }

    if (users.some(user => user.password === password)) {
      toast("Šāda parole jau tiek izmantota. Izvēlies citu paroli.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      password
    };

    users.push(newUser);

    saveUsers(users);
    setCurrentUser(newUser);

    if (!localStorage.getItem(STORAGE.favorites)) {
      setFavorites([]);
    }

    $("#registerForm").reset();

    closeModal($("#registerModal"));

    updateHeader();

    toast("Konts veiksmīgi izveidots!");

    setTimeout(() => {
      location.href = "profile.html";
    }, 700);
  });

  $("#loginForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#loginName")?.value.trim();
    const password = $("#loginPassword")?.value.trim();

    if (!name || !password) {
      toast("Ievadi lietotājvārdu un paroli.");
      return;
    }

    const user = getUsers().find(item =>
      item.name.toLowerCase() === name.toLowerCase() &&
      item.password === password
    );

    if (!user) {
      toast("Nepareizs lietotājvārds vai parole.");
      return;
    }

    setCurrentUser(user);

    $("#loginForm").reset();

    closeModal($("#loginModal"));

    updateHeader();

    toast("Veiksmīga pieslēgšanās!");

    setTimeout(() => {
      location.href = "profile.html";
    }, 700);
  });

  $("#logoutButton")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE.user);

    toast("Tu izgāji no konta.");

    setTimeout(() => {
      location.href = "index.html";
    }, 400);
  });

  $("#photoInput")?.addEventListener("change", event => {
    const file = event.target.files?.[0];

    if (!file || !file.type.startsWith("image/")) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      localStorage.setItem(STORAGE.photo, reader.result);

      renderProfile();

      toast("Profila fotogrāfija saglabāta.");
    };

    reader.readAsDataURL(file);
  });
}

function setupCatalog() {
  $("#searchTea")?.addEventListener("input", renderCatalog);

  $("#typeFilter")?.addEventListener("change", renderCatalog);

  $$(".categoryBtn").forEach(button => {
    button.addEventListener("click", () => {
      const filter = $("#typeFilter");

      if (filter) {
        filter.value = button.dataset.type;
      }

      renderCatalog();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupAuth();
  setupCatalog();
  renderCurrentPage();
});