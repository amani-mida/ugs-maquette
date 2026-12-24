"use client";

/** Bascule clair / sombre. Le choix est relu au chargement par le script de `layout.tsx`. */
export function ThemeToggle() {
  const toggle = () => {
    const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Stockage bloqué : le choix vaut pour la page en cours.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Changer de thème, clair ou sombre"
      className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-paper transition-colors hover:border-accent hover:text-accent"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="light:hidden" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M19 5l-1.400 1.400M6.400 17.600 5 19" />
        <path className="hidden light:block" d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />
      </svg>
    </button>
  );
}
