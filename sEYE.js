let n = 1;          // numéro actuel
let max = 10;      // limite
let number = document.getElementById("number");

// fonction pour parler
function parler(text) {
  let voix = new SpeechSynthesisUtterance(text);
  voix.lang = "fr-FR";
  speechSynthesis.speak(voix);
}

// bouton +
function plus() {
  if (n < max) {
    n = n + 1;
    number.innerHTML = n;
    parler("Client numéro " + n);
  }
}

// bouton -
function moins() {
  if (n > 1) {
    n = n - 1;
    number.innerHTML = n;
    parler("Client numéro " + n);
  }
}

// bouton reset
function reset() {
  n = 1;
  number.innerHTML = n;
  parler("Retour au client numéro 1");
}
