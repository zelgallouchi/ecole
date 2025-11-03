const form = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const identifiantInput = document.getElementById("Identifiant");
const secureSection = document.getElementById("secureSection");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = identifiantInput.value
    const pwd = passwordInput.value
    if ((name === "zak" || name === "ahmed") && pwd === "123") {
      alert("Connexion réussie !");
      secureSection.classList.remove("hidden");
      form.classList.add("hidden");
      localStorage.setItem("userInfos", JSON.stringify({ name, pwd }));
    } else {
      alert("Identifiant ou Mot de passe incorrect !");
    }
  });
}



function siConnecte() {
  const user = JSON.parse(localStorage.getItem("userInfos"))
  if (user) {
    secureSection.classList.remove("hidden");
    form.classList.add("hidden");
  }
}
siConnecte()