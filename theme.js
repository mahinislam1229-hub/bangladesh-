const themePreferences = ["system", "light", "dark"];
const themeStorageKey = "mahin-site-theme";
const themeButton = document.querySelector(".theme-toggle");
const themeLabel = themeButton.querySelector(".theme-label");

const savedTheme = localStorage.getItem(themeStorageKey);
let themePreference = themePreferences.includes(savedTheme) ? savedTheme : "system";

function updateTheme() {
  if (themePreference === "system") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.dataset.theme = themePreference;
  }

  const nextPreference = themePreferences[(themePreferences.indexOf(themePreference) + 1) % themePreferences.length];
  themeLabel.textContent = themePreference.charAt(0).toUpperCase() + themePreference.slice(1);
  themeButton.setAttribute("aria-label", `Theme preference: ${themePreference}. Activate to switch to ${nextPreference} theme.`);
  themeButton.title = `Current theme: ${themePreference}. Click to switch to ${nextPreference}.`;
}

themeButton.addEventListener("click", () => {
  themePreference = themePreferences[(themePreferences.indexOf(themePreference) + 1) % themePreferences.length];
  localStorage.setItem(themeStorageKey, themePreference);
  updateTheme();
});

updateTheme();
