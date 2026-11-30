// Menu
const burger = document.getElementById("burger");
const navMenu = document.getElementById("nav-menu");

burger.addEventListener("click", function () {
  navMenu.classList.toggle("is-open");

  const isOpen = navMenu.classList.contains("is-open");
  burger.setAttribute("aria-expanded", isOpen);
  burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  burger.innerHTML = isOpen ? "&times;" : "&#9776;";
});

// Dropdown
const moreButton = document.getElementById("more");
const dropdown = moreButton.parentElement;

moreButton.addEventListener("click", function () {
  dropdown.classList.toggle("is-open");
  moreButton.setAttribute("aria-expanded", dropdown.classList.contains("is-open"));
});

// Close the dropdown when clicking anywhere else
document.addEventListener("click", function (event) {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove("is-open");
    moreButton.setAttribute("aria-expanded", "false");
  }
});

// Filters
const chips = document.querySelectorAll(".chip");
const items = document.querySelectorAll(".event-list li");

chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    const filter = chip.dataset.filter;

    chips.forEach(function (other) {
      other.setAttribute("aria-pressed", other === chip);
    });

    items.forEach(function (item) {
      item.hidden = filter !== "all" && item.dataset.type !== filter;
    });
  });
});

// Form
const form = document.getElementById("signup");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    window.location.href = "thanks.html";
  });
}
