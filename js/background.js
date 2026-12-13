let folder = "assets/img/";

if (window.location.pathname.includes("/pages/")) {
  folder = "../assets/img/";
}

function changeBackground() {
  const number = Math.floor(Math.random() * 10) + 1;

  const image = new Image();
  image.src = `${folder}fondo${number}.jpg`;

  image.onload = function () {
    document.body.style.backgroundImage = `url(${folder}fondo${number}.jpg)`;
  };
}

changeBackground();
setInterval(changeBackground, 15000);
