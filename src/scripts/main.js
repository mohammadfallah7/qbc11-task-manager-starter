document.addEventListener("DOMContentLoaded", () => {
  const toggleTheme = document.getElementById("toggle-theme");

  toggleTheme.addEventListener("click", () => {
    const currentTheme = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";

    if (currentTheme === "dark") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  });
});
