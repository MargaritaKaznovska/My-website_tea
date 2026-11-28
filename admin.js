

(() => {
  const ADMIN_PASSWORD = "tea2026";
  const SESSION_KEY = "teaDveseliAdminSession";
  const TEAS_KEY = "teaDveseliTeas";

  const $ = (id) => document.getElementById(id);

  let selectedImage = "";
  let removeExistingImage = false;

  const TYPE_LABELS = {
    green: "Zaļā tēja",
    black: "Melnā tēja",
    white: "Baltā tēja",
    oolong: "Oolong tēja",
    herbal: "Zāļu tēja",
    fruit: "Augļu tēja",
    yellow: "Dzeltenā tēja",
    "pu-erh": "Pu-erh tēja"
  };

  document.addEventListener("DOMContentLoaded", () => {
    const loginForm = $("adminLoginForm");
    const teaForm = $("adminTeaForm");
    const teaList = $("adminTeaList");
    const imageInput = $("adminImageFile");

    function setMessage(id, text, isError = false) {
      const element = $(id);
      if (!element) return;

      element.textContent = text;
      element.classList.toggle("isError", isError);
      element.classList.toggle("isSuccess", !isError && text !== "");
    }

    function isLoggedIn() {
      return sessionStorage.getItem(SESSION_KEY) === "true";
    }

    function getInitialTeas() {
      try {
        if (typeof TEAS !== "undefined" && Array.isArray(TEAS)) {
          return TEAS.map((tea) => ({ ...tea }));
        }
      } catch (error) {
        console.warn("Neizdevās nolasīt sākotnējās tējas.", error);
      }

      return [];
    }

    function getTeas() {
      const saved = localStorage.getItem(TEAS_KEY);

      if (saved !== null) {
        try {
          const teas = JSON.parse(saved);
          return Array.isArray(teas) ? teas : [];
        } catch (error) {
          console.error("Saglabāto tēju dati nav derīgi.", error);
        }
      }

      return getInitialTeas();
    }

    function saveTeas(teas) {
      try {
        localStorage.setItem(TEAS_KEY, JSON.stringify(teas));
        return true;
      } catch (error) {
        console.error("Neizdevās saglabāt tējas.", error);
        setMessage(
          "adminPanelMessage",
          "Neizdevās saglabāt datus. Iespējams, attēls ir pārāk liels. Izvēlieties mazāku attēlu.",
          true
        );
        return false;
      }
    }

    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);
    }

    function getTeaName(tea) {
      return tea.name || tea.title || "Tēja bez nosaukuma";
    }

    function getTeaType(tea) {
      return tea.type || "";
    }

    function getTeaImage(tea) {
      return tea.image || tea.img || "";
    }

    function showImagePreview(src) {
      const box = $("adminImagePreviewBox");
      const image = $("adminImagePreview");

      if (!src) {
        image.removeAttribute("src");
        box.hidden = true;
        return;
      }

      image.src = src;
      box.hidden = false;
    }

    function showScreen() {
      $("adminLoginSection").hidden = isLoggedIn();
      $("adminPanel").hidden = !isLoggedIn();

      if (isLoggedIn()) {
        renderTeas();
      }
    }

    function login(event) {
      event.preventDefault();

      const password = $("adminPassword").value;

      if (password !== ADMIN_PASSWORD) {
        setMessage("adminLoginMessage", "Nepareiza parole. Mēģiniet vēlreiz.", true);
        $("adminPassword").value = "";
        $("adminPassword").focus();
        return;
      }

      sessionStorage.setItem(SESSION_KEY, "true");
      loginForm.reset();
      setMessage("adminLoginMessage", "");
      setMessage("adminPanelMessage", "");
      showScreen();
    }

    function logout() {
      sessionStorage.removeItem(SESSION_KEY);
      resetForm();
      showScreen();
      setMessage("adminLoginMessage", "Jūs esat izgājis no administratora konta.");
    }

    function renderTeas() {
      const teas = getTeas();
      const search = ($("adminSearch").value || "").trim().toLocaleLowerCase("lv");

      $("adminTeaCount").textContent = String(teas.length);

      const filtered = teas
        .map((tea, index) => ({ tea, index }))
        .filter(({ tea }) => getTeaName(tea).toLocaleLowerCase("lv").includes(search));

      if (filtered.length === 0) {
        teaList.innerHTML = `
          <div class="adminEmptyState">
            <span>🍃</span>
            <h3>${teas.length ? "Tēja nav atrasta" : "Katalogs vēl ir tukšs"}</h3>
            <p>${teas.length
              ? "Pamēģiniet citu meklēšanas vārdu."
              : "Pievienojiet pirmo tēju, izmantojot formu."}</p>
          </div>`;
        return;
      }

      teaList.innerHTML = filtered.map(({ tea, index }) => {
        const image = getTeaImage(tea);
        const type = getTeaType(tea);

        return `
          <article class="adminTeaItem">
            <div class="adminTeaThumb">
              ${
                image
                  ? `<img src="${escapeHTML(image)}" alt=""
                         onerror="this.style.display='none'">`
                  : `<span>🍵</span>`
              }
            </div>
            <div class="adminTeaInfo">
              <strong>${escapeHTML(getTeaName(tea))}</strong>
              <span>${escapeHTML(TYPE_LABELS[type] || tea.typeLabel || tea.type_label || type || "Nav norādīts")}</span>
            </div>
            <div class="adminTeaActions">
              <button type="button" class="adminEditButton" data-edit="${index}">
                Rediģēt
              </button>
              <button type="button" class="adminDeleteButton" data-delete="${index}">
                Dzēst
              </button>
            </div>
          </article>`;
      }).join("");
    }

    function resetForm() {
      teaForm.reset();
      $("adminTeaIndex").value = "";
      $("adminFormTitle").textContent = "Pievienot tēju";
      $("adminFormEyebrow").textContent = "JAUNA TĒJA";
      $("adminTeaSubmit").textContent = "Pievienot tēju";
      $("adminImageStatus").textContent = "";
      selectedImage = "";
      removeExistingImage = false;
      showImagePreview("");
      setMessage("adminPanelMessage", "");
    }

    function fillForm(index) {
      const teas = getTeas();
      const tea = teas[index];

      if (!tea) return;

      $("adminTeaIndex").value = String(index);
      $("adminName").value = tea.name || tea.title || "";
      $("adminType").value = tea.type || "";
      $("adminOrigin").value = tea.origin || "";
      $("adminRegion").value = tea.region || "";
      $("adminTaste").value = tea.taste || "";
      $("adminDescription").value = tea.description || tea.about || "";
      $("adminEffects").value = tea.effects || "";
      $("adminProduction").value = tea.production || "";
      $("adminBrewing").value = tea.brewing || "";

      selectedImage = getTeaImage(tea);
      removeExistingImage = false;
      imageInput.value = "";
      showImagePreview(selectedImage);

      $("adminFormTitle").textContent = "Rediģēt tēju";
      $("adminFormEyebrow").textContent = "TĒJAS LABOŠANA";
      $("adminTeaSubmit").textContent = "Saglabāt izmaiņas";
      $("adminImageStatus").textContent = selectedImage
        ? "Pašlaik izmantotais attēls."
        : "Attēls nav pievienots.";

      $("adminEditor").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function handleImageSelection(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        setMessage("adminPanelMessage", "Lūdzu, izvēlieties attēla failu.", true);
        imageInput.value = "";
        return;
      }

      // Ierobežojums palīdz izvairīties no localStorage vietas trūkuma.
      if (file.size > 2 * 1024 * 1024) {
        setMessage(
          "adminPanelMessage",
          "Attēls ir pārāk liels. Izvēlieties attēlu, kas nepārsniedz 2 MB.",
          true
        );
        imageInput.value = "";
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        selectedImage = String(reader.result || "");
        removeExistingImage = false;
        showImagePreview(selectedImage);
        $("adminImageStatus").textContent = `Izvēlēts attēls: ${file.name}`;
        setMessage("adminPanelMessage", "");
      };

      reader.onerror = () => {
        setMessage("adminPanelMessage", "Neizdevās nolasīt attēlu.", true);
      };

      reader.readAsDataURL(file);
    }

    function removeImage() {
      selectedImage = "";
      removeExistingImage = true;
      imageInput.value = "";
      showImagePreview("");
      $("adminImageStatus").textContent = "Attēls tiks noņemts pēc saglabāšanas.";
    }

    function saveTea(event) {
      event.preventDefault();

      if (!isLoggedIn()) {
        showScreen();
        setMessage("adminLoginMessage", "Vispirms pieslēdzieties.", true);
        return;
      }

      const name = $("adminName").value.trim();
      const type = $("adminType").value;

      if (!name || !type) {
        setMessage("adminPanelMessage", "Norādiet tējas nosaukumu un veidu.", true);
        return;
      }

      const teas = getTeas();
      const indexValue = $("adminTeaIndex").value;
      const isEditing = indexValue !== "";
      const index = Number(indexValue);

      if (isEditing && (!Number.isInteger(index) || !teas[index])) {
        setMessage("adminPanelMessage", "Tēja nav atrasta. Atveriet to rediģēšanai vēlreiz.", true);
        return;
      }

      const oldTea = isEditing ? teas[index] : {};

      const teaData = {
        ...oldTea,
        id: oldTea.id ?? `tea-${Date.now()}`,
        name,
        type,
        typeLabel: TYPE_LABELS[type] || type,
        type_label: TYPE_LABELS[type] || type,
        origin: $("adminOrigin").value.trim(),
        region: $("adminRegion").value.trim(),
        taste: $("adminTaste").value.trim(),
        description: $("adminDescription").value.trim(),
        effects: $("adminEffects").value.trim(),
        production: $("adminProduction").value.trim(),
        brewing: $("adminBrewing").value.trim(),
        image: removeExistingImage ? "" : (selectedImage || getTeaImage(oldTea))
      };

      if (isEditing) {
        teas[index] = teaData;
      } else {
        teas.push(teaData);
      }

      if (!saveTeas(teas)) return;

      renderTeas();
      resetForm();

      setMessage(
        "adminPanelMessage",
        isEditing ? "Tējas informācija veiksmīgi atjaunota." : "Jaunā tēja veiksmīgi pievienota."
      );
    }

    function deleteTea(index) {
      const teas = getTeas();
      const tea = teas[index];

      if (!tea) return;

      const confirmed = window.confirm(
        `Vai tiešām vēlaties dzēst tēju "${getTeaName(tea)}"?`
      );

      if (!confirmed) return;

      teas.splice(index, 1);

      if (!saveTeas(teas)) return;

      if ($("adminTeaIndex").value === String(index)) {
        resetForm();
      } else if ($("adminTeaIndex").value !== "") {
        const editingIndex = Number($("adminTeaIndex").value);
        if (editingIndex > index) {
          $("adminTeaIndex").value = String(editingIndex - 1);
        }
      }

      renderTeas();
      setMessage("adminPanelMessage", "Tēja veiksmīgi izdzēsta.");
    }

    loginForm.addEventListener("submit", login);
    $("adminLogout").addEventListener("click", logout);
    teaForm.addEventListener("submit", saveTea);
    $("adminCancelEdit").addEventListener("click", resetForm);
    imageInput.addEventListener("change", handleImageSelection);
    $("adminRemoveImage").addEventListener("click", removeImage);
    $("adminSearch").addEventListener("input", renderTeas);

    teaList.addEventListener("click", (event) => {
      const editButton = event.target.closest("[data-edit]");
      const deleteButton = event.target.closest("[data-delete]");

      if (editButton) fillForm(Number(editButton.dataset.edit));
      if (deleteButton) deleteTea(Number(deleteButton.dataset.delete));
    });

    showScreen();
  });
})();
