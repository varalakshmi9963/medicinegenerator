window.MediApp = (() => {
  const medicines = window.MEDICINES;
  let activeView = "search";
  let started = false;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function getSavedMedicines() {
    const username = window.MediAuth.getCurrentUser();
    return JSON.parse(localStorage.getItem(`mediguide_saved_${username}`) || "[]");
  }

  function saveMedicines(names) {
    const username = window.MediAuth.getCurrentUser();
    localStorage.setItem(`mediguide_saved_${username}`, JSON.stringify(names));
  }

  function medicineCard(medicine) {
    const saved = getSavedMedicines().includes(medicine.name);
    const safeName = medicine.name.replaceAll("\\", "\\\\").replaceAll("'", "\\'");
    return `
      <article class="medicine-card panel">
        <h3>${escapeHtml(medicine.name)}</h3>
        <span class="category">${escapeHtml(medicine.category)}</span>
        <div class="detail-row"><strong>Common uses</strong>${escapeHtml(medicine.use)}</div>
        <div class="detail-row"><strong>Active ingredient</strong>${escapeHtml(medicine.ingredients)}</div>
        <div class="detail-row"><strong>Usage directions</strong>${escapeHtml(medicine.dosage)}</div>
        <div class="warning"><strong>Warning:</strong> ${escapeHtml(medicine.warning)}</div>
        <div class="card-actions">
          <button type="button" onclick="MediApp.toggleSaved('${safeName}')">${saved ? "Remove saved" : "Save"}</button>
          <button type="button" onclick="MediApp.printMedicine('${safeName}')">Print</button>
        </div>
      </article>
    `;
  }

  function runSearch(query = "") {
    const normalized = query.toLowerCase().trim();
    const matches = medicines.filter((medicine) => {
      if (!normalized) return true;
      const searchable = [
        medicine.name,
        medicine.category,
        medicine.use,
        medicine.ingredients,
        ...medicine.symptoms
      ].join(" ").toLowerCase();
      return normalized.split(/\s+/).every((word) => searchable.includes(word));
    });
    document.getElementById("results").innerHTML = matches.length
      ? matches.map(medicineCard).join("")
      : `<div class="empty-state panel">No matching medicine found. Try a symptom such as fever or headache.</div>`;
  }

  function quickSearch(term) {
    document.getElementById("searchInput").value = term;
    runSearch(term);
  }

  function toggleSaved(name) {
    const saved = getSavedMedicines();
    const updated = saved.includes(name)
      ? saved.filter((item) => item !== name)
      : [...saved, name];
    saveMedicines(updated);
    if (activeView === "search") runSearch(document.getElementById("searchInput").value);
    if (activeView === "saved") renderSaved();
    renderDashboard();
  }

  function renderSaved() {
    const saved = getSavedMedicines();
    const matches = medicines.filter((medicine) => saved.includes(medicine.name));
    document.getElementById("savedResults").innerHTML = matches.length
      ? matches.map(medicineCard).join("")
      : `<div class="empty-state panel">You have not saved any medicines yet.</div>`;
  }

  function printMedicine(name) {
    const medicine = medicines.find((item) => item.name === name);
    document.getElementById("results").innerHTML = medicineCard(medicine);
    setTimeout(() => window.print(), 100);
  }

  function renderDashboard() {
    document.getElementById("medicineCount").textContent = medicines.length;
    document.getElementById("categoryCount").textContent =
      new Set(medicines.map((medicine) => medicine.category)).size;
    document.getElementById("savedCount").textContent = getSavedMedicines().length;
    document.getElementById("dashboardTable").innerHTML = medicines
      .map((medicine) => `
        <tr>
          <td>${escapeHtml(medicine.name)}</td>
          <td>${escapeHtml(medicine.category)}</td>
          <td>${escapeHtml(medicine.symptoms.join(", "))}</td>
        </tr>
      `).join("");
  }

  function start() {
    if (started) return;
    started = true;

    document.getElementById("searchForm").addEventListener("submit", (event) => {
      event.preventDefault();
      runSearch(document.getElementById("searchInput").value);
    });

    document.getElementById("printBtn").addEventListener("click", () => window.print());

    document.querySelectorAll(".nav-btn[data-view]").forEach((button) => {
      button.addEventListener("click", () => {
        activeView = button.dataset.view;
        document.querySelectorAll(".nav-btn").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        document.getElementById("searchView").classList.toggle("hidden", activeView !== "search");
        document.getElementById("savedView").classList.toggle("hidden", activeView !== "saved");
        document.getElementById("dashboardView").classList.toggle("hidden", activeView !== "dashboard");
        document.getElementById("viewTitle").textContent =
          activeView === "search" ? "Medicine search" :
          activeView === "saved" ? "Saved medicines" : "Dashboard";

        if (activeView === "saved") renderSaved();
        if (activeView === "dashboard") renderDashboard();
      });
    });

    document.getElementById("languageSelect").addEventListener("change", (event) => {
      const translations = {
        hi: {
          "Medicine search": "दवा खोजें",
          "Saved medicines": "सहेजी गई दवाएं",
          "Dashboard": "डैशबोर्ड",
          "Logout": "लॉग आउट",
          "Search": "खोजें",
          "Print / PDF": "प्रिंट / पीडीएफ"
        },
        es: {
          "Medicine search": "Buscar medicamentos",
          "Saved medicines": "Medicamentos guardados",
          "Dashboard": "Panel",
          "Logout": "Cerrar sesión",
          "Search": "Buscar",
          "Print / PDF": "Imprimir / PDF"
        }
      };

      const language = translations[event.target.value] || {};
      document.querySelectorAll("[data-view]").forEach((button) => {
        const text = button.textContent.trim();
        if (language[text]) button.textContent = language[text];
      });
      const names = {
        search: "Medicine search",
        saved: "Saved medicines",
        dashboard: "Dashboard"
      };
      document.getElementById("viewTitle").textContent = language[names[activeView]] || names[activeView];
    });

    const quickTerms = ["Headache", "Fever", "Cold", "Cough", "Allergy", "Stomach upset"];
    document.getElementById("quickSearch").innerHTML = quickTerms
      .map((term) => `<button class="chip" type="button" onclick="MediApp.quickSearch('${term}')">${term}</button>`)
      .join("");

    renderDashboard();
    runSearch("");
  }

  if (window.MediAuth.getCurrentUser()) start();

  return { start, quickSearch, toggleSaved, printMedicine };
})();
