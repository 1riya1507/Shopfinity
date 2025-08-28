const selectedLangSpan = document.getElementById("selected-lang");
const dropdown = document.getElementById("language-options");
const wrapper = document.getElementById("language-wrapper");
const arrow = wrapper.querySelector(".arrow");

// Show dropdown on hover
// wrapper.addEventListener("mouseenter", () => {
//   dropdown.style.display = "flex";
//   arrow.style.transform = "rotate(180deg)";
// });

// wrapper.addEventListener("mouseleave", () => {
//   dropdown.style.display = "none";
//   arrow.style.transform = "rotate(0deg)";
// });

// dropdown.addEventListener("mouseenter", () => {
//   dropdown.style.display = "flex";
// });

// dropdown.addEventListener("mouseleave", () => {
//   dropdown.style.display = "none";
//   arrow.style.transform = "rotate(0deg)";
// });

let isDropdownOpen = false;

wrapper.addEventListener("click", () => {
  isDropdownOpen = !isDropdownOpen;
  dropdown.style.display = isDropdownOpen ? "flex" : "none";
  arrow.style.transform = isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)";
});

document.addEventListener("click", (event) => {
  if (!wrapper.contains(event.target)) {
    dropdown.style.display = "none";
    arrow.style.transform = "rotate(0deg)";
    isDropdownOpen = false;
  }
});

document.getElementById("back-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
// Language selection logic
document.querySelectorAll(".language-options div").forEach((option) => {
  option.addEventListener("click", function (e) {
    // Always get the closest div with data-code
    const parentOption = e.target.closest("div[data-code]");
    if (!parentOption) return;

    const selectedCode = parentOption.getAttribute("data-code");

    // Set language code (EN for English)
    selectedLangSpan.textContent = selectedCode === "EN" ? "EN" : selectedCode;

    localStorage.setItem("selectedLang", selectedCode);

    dropdown.style.display = "none";
    arrow.style.transform = "rotate(0deg)";
  });
});

// ✅ Restore language from localStorage on page load
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("selectedLang");
  if (savedLang) selectedLangSpan.textContent = savedLang;
});
