const contactForm = document.getElementById("contactForm");

const formBtn = document.getElementById("form-btn");
const nom = document.getElementById("nom");
//formBtn.disabled=true;

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("le champ");
  if (nom.value == "") {
    document.querySelector(".error-nom").textContent = "le champ est requis";
    console.log("error");
  } else {
    document.querySelector(".error-nom").textContent = "";
  }

  // validation des autres champs

  if (nom.value != "") {
    //traitememt des données
  }
});
