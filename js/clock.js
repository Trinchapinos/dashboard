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
}

updateClock();
setInterval(updateClock, 1000);
