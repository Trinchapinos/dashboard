const formLinks = document.getElementById("links-form");
const linkTitle = document.getElementById("link-title");
const linkUrl = document.getElementById("link-url");
const linksList = document.getElementById("links-list");

let links = JSON.parse(localStorage.getItem("links")) || [];

function saveLinks() {
  localStorage.setItem("links", JSON.stringify(links));
}

function addLink(event) {
  event.preventDefault();
  const newLink = {
    title: linkTitle.value,
    url: linkUrl.value,
  };
  links.push(newLink);
  saveLinks();
  renderLinks();
  formLinks.reset();
}

formLinks.addEventListener("submit", addLink);

function renderLinks() {
  linksList.innerHTML = links
    .map(
      (link, index) =>
        `<li>
  <a  href="${link.url}" target="_blank" rel="noopener noreferrer">${link.title}</a>
  <button class="delete-button" data-index="${index}">X</button>
  </li>`,
    )
    .join("");
}

renderLinks();

function deleteLink(event) {
  if (event.target.classList.contains("delete-button")) {
    links.splice(event.target.dataset.index, 1);
    saveLinks();
    renderLinks();
  }
}
linksList.addEventListener("click", deleteLink);
