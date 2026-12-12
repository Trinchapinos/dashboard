const clockTime = document.getElementById("clock-time");
const clockDate = document.getElementById("clock-date");
const clockMessage = document.getElementById("clock-message");

function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  clockTime.textContent = `${hours}:${minutes}:${seconds}`;

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  clockDate.textContent = `${day}/${month}/${year}`;

  const currentHour = now.getHours();
  if (currentHour < 7) {
    clockMessage.textContent = `Es hora de descansar. Apaga y sigue mañana`;
  } else if (currentHour < 12) {
    clockMessage.textContent = `Buenos días, desayuna fuerte y a darle al código`;
  } else if (currentHour < 14) {
    clockMessage.textContent = `Echa un rato más pero no olvides comer`;
  } else if (currentHour < 16) {
    clockMessage.textContent = `Espero que hayas comido`;
  } else if (currentHour < 18) {
    clockMessage.textContent = `Buenas tardes, el último empujón`;
  } else if (currentHour < 22) {
    clockMessage.textContent = `Esto ya son horas extras, ... piensa en parar pronto`;
  } else {
    clockMessage.textContent = `Buenas noches, es hora de pensar en parar y descansar`;
  }
}

updateClock();
setInterval(updateClock, 1000);
