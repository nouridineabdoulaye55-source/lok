// Sélection des éléments
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

// Fonction pour afficher une erreur
function showError(input, message) {
  const errorElement = input.parentElement.querySelector(".error-message");

  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.remove("hidden");
  }

  input.classList.add("border-red-500");
  input.classList.remove("border-gray-300");
}

// Fonction pour masquer une erreur
function hideError(input) {
  const errorElement = input.parentElement.querySelector(".error-message");

  if (errorElement) {
    errorElement.textContent = "";
    errorElement.classList.add("hidden");
  }

  input.classList.remove("border-red-500");
  input.classList.add("border-gray-300");
}

// Validation du nom
function validateNom(input) {
  const value = input.value.trim();

  if (value === "") {
    showError(input, "Le nom est requis");
    return false;
  }

  if (value.length < 2) {
    showError(input, "Le nom doit contenir au moins 2 caractères");
    return false;
  }

  hideError(input);
  return true;
}

// Validation de l'email
function validateEmail(input) {
  const value = input.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === "") {
    showError(input, "L'email est requis");
    return false;
  }

  if (!emailRegex.test(value)) {
    showError(input, "Veuillez entrer une adresse email valide");
    return false;
  }

  hideError(input);
  return true;
}

// Validation du sujet
function validateSujet(input) {
  const value = input.value.trim();

  if (value === "") {
    showError(input, "Le sujet est requis");
    return false;
  }

  if (value.length < 3) {
    showError(input, "Le sujet doit contenir au moins 3 caractères");
    return false;
  }

  hideError(input);
  return true;
}

// Validation du message
function validateMessage(input) {
  const value = input.value.trim();

  if (value === "") {
    showError(input, "Le message est requis");
    return false;
  }

  if (value.length < 10) {
    showError(input, "Le message doit contenir au moins 10 caractères");
    return false;
  }

  hideError(input);
  return true;
}

// Ajout des événements de validation en temps réel
document.getElementById("nom").addEventListener("blur", function () {
  validateNom(this);
});

document.getElementById("email").addEventListener("blur", function () {
  validateEmail(this);
});

document.getElementById("sujet").addEventListener("blur", function () {
  validateSujet(this);
});

document.getElementById("message").addEventListener("blur", function () {
  validateMessage(this);
});

// Validation lors de la soumission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Masquer le message de succès
  successMessage.classList.add("hidden");

  // Récupération des champs
  const nom = document.getElementById("nom");
  const email = document.getElementById("email");
  const sujet = document.getElementById("sujet");
  const message = document.getElementById("message");

  // Validation de tous les champs
  const isNomValid = validateNom(nom);
  const isEmailValid = validateEmail(email);
  const isSujetValid = validateSujet(sujet);
  const isMessageValid = validateMessage(message);

  // Si tous les champs sont valides
  if (isNomValid && isEmailValid && isSujetValid && isMessageValid) {
    // Afficher le message de succès
    successMessage.classList.remove("hidden");

    // Réinitialiser le formulaire
    form.reset();

    // Ici, vous pouvez envoyer les données vers votre script PHP
    console.log("Formulaire valide - Prêt à être envoyé au serveur");

    // Exemple d'envoi avec fetch (à adapter selon votre backend PHP)
    /*
                const formData = new FormData(form);
                fetch('traitement.php', {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    console.log('Succès:', data);
                })
                .catch(error => {
                    console.error('Erreur:', error);
                });
                */
  } else {
    // Faire défiler jusqu'au premier champ invalide
    const firstError = form.querySelector(".border-red-500");
    if (firstError) {
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});
