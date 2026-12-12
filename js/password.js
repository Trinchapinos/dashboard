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
  if (length < 12 || length > 50) {
    passwordResult.textContent = `Elige un valor válido entre 12 y 50`;
    return;
  }
  let password =
    getRandomCharacter(upperCase) +
    getRandomCharacter(lowCase) +
    getRandomCharacter(symbols) +
    getRandomCharacter(numbers) +
    "";

  for (let i = 4; i < length; i++) {
    password = password + getRandomCharacter(allCharacters);
  }

  const mixedPassword = password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
  passwordResult.textContent = `${mixedPassword}`;
}

passwordBtn.addEventListener("click", generatePassword);
