const nav = document.querySelector(".navigation");
const links = [...document.querySelectorAll(".nav-link")];
const panels = [...document.querySelectorAll(".dropdown-panel")];

function moveIndicator(link) {
  const navRect = nav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  nav.style.setProperty("--indicator-x", `${linkRect.left - navRect.left}px`);
  nav.style.setProperty("--indicator-width", `${linkRect.width}px`);
}

function showMenu(link) {
  links.forEach(item => {
    const selected = item === link;
    item.classList.toggle("active", selected);
    item.setAttribute("aria-expanded", selected && item.dataset.menu !== "home" && item.dataset.menu !== "contact" ? "true" : "false");
  });

  panels.forEach(panel => {
    panel.classList.toggle("visible", panel.dataset.panel === link.dataset.menu);
  });

  moveIndicator(link);
}

links.forEach(link => {
  link.addEventListener("mouseenter", () => showMenu(link));
  link.addEventListener("focus", () => showMenu(link));
  link.addEventListener("click", event => {
    event.preventDefault();
    showMenu(link);
  });
});

nav.addEventListener("mouseleave", () => {
  const active = links.find(link => link.classList.contains("active")) || links[0];
  showMenu(active);
});

window.addEventListener("resize", () => {
  const active = links.find(link => link.classList.contains("active")) || links[0];
  moveIndicator(active);
});

window.addEventListener("DOMContentLoaded", () => moveIndicator(links[0]));

document.querySelector("#commentButton").addEventListener("click", () => {
  const button = document.querySelector("#commentButton");
  button.textContent = "Thanks for checking out the demo!";
  window.setTimeout(() => button.textContent = 'Comment "Navigation" for code', 1800);
});
