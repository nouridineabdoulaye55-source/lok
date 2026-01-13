let formulaire = document.getElementById("monFormulaire");
formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  // Récupération des champs
  let nom = document.getElementById("nom").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  // Zones d'erreur
  let errorNom = document.getElementById("errorNom");
  let errorEmail = document.getElementById("errorEmail");
  let errorPassword = document.getElementById("errorPassword");

  // Réinitialisation des erreurs
  errorNom.textContent = "";
  errorEmail.textContent = "";
  errorPassword.textContent = "";

  // Validation du nom
  let formulaireValide = true;
  if (nom === "") {
    errorNom.textContent = "Le nom est obligatoire";
    formulaireValide = false;
  }

  // Validation de l'email
  let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    errorEmail.textContent = "L'email est obligatoire";
    formulaireValide = false;
  } else if (!regexEmail.test(email)) {
    errorEmail.textContent = "Format email invalide";
    formulaireValide = false;
  }

  // Validation du mot de passe
  if (password.length < 6) {
    errorPassword.textContent = "Minimum 6 caractères";
    formulaireValide = false;
  }

  // Envoi si valide
  if (formulaireValide) {
    alert("Formulaire envoyé avec succès !");
    formulaire.reset();
  }
});
