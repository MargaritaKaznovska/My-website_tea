

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("adminLoginForm");
  const message = document.getElementById("adminLoginMessage");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("adminName").value.trim();
    const password = document.getElementById("adminPassword").value;

    // Demonstrācijas pieslēgšanās dati
    if (username === "admin" && password === "tea2026") {
      sessionStorage.setItem("teaDveseliAdminSession", "true");

      // Pēc veiksmīgas pieslēgšanās atver administratora paneli
      window.location.href = "admin.html";
      return;
    }

    message.textContent = "Nepareizs lietotājvārds vai parole.";
    message.style.color = "#b42318";
  });
});
