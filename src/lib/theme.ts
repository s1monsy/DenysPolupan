export const THEME_STORAGE_KEY = "theme";
export const DARK_THEME = "dark";
export const LIGHT_THEME = "light";

export const THEME_INIT_SCRIPT = `
  document.documentElement.classList.add("no-transition");

  try {
    if (localStorage.getItem("${THEME_STORAGE_KEY}") === "${DARK_THEME}") {
      document.documentElement.classList.add("dark");
    }
  } catch {}

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.documentElement.classList.remove("no-transition");
    });
  });
`;
