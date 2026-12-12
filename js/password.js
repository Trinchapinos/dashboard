const passwordLength = document.getElementById("password-length");
const passwordBtn = document.getElementById("password-button");
const passwordResult = document.getElementById("password-result");

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+";

const allCharacters = upperCase + lowCase + numbers + symbols;

function getRandomCharacter(text) {
  const position = Math.floor(Math.random() * text.length);
  return text[position];
}

function generatePassword() {
  const length = Number(passwordLength.value);
  let password = "";

  for (let i = 0; i < length; i++) {
    password = password + getRandomCharacter(allCharacters);
  }
  passwordResult.textContent = `${password}`;
}

passwordBtn.addEventListener("click", generatePassword);
