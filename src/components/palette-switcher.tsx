"use client";

/** Outil provisoire de comparaison des palettes : à retirer une fois le choix fait. */
const palettes = [
  { id: "a", label: "Bleu nuit", swatches: ["#0a1330", "#7583ac", "#ff6400"], active: "in-data-[palette=a]:border-paper" },
  { id: "b", label: "Anthracite", swatches: ["#1a1c1e", "#f4f4f3", "#ff6400"], active: "in-data-[palette=b]:border-paper" },
  { id: "c", label: "Sable", swatches: ["#0a1330", "#f3ede1", "#dcc08a"], active: "in-data-[palette=c]:border-paper" },
];

function choosePalette(id: string) {
  document.documentElement.setAttribute("data-palette", id);
  try {
    localStorage.setItem("palette", id);
  } catch {
    // Stockage bloqué : le choix vaut pour la page en cours.
  }
}

export function PaletteSwitcher() {
  return (
    <div role="group" aria-label="Comparer les palettes" className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-xl border border-line bg-panel p-1.5 shadow-lg">
      {palettes.map((palette) => (
        <button
          key={palette.id}
          type="button"
          onClick={() => choosePalette(palette.id)}
          className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-transparent px-3 text-sm text-paper ${palette.active}`}
        >
          <span className="flex" aria-hidden="true">
            {palette.swatches.map((color) => (
              <span key={color} className="-ml-1 size-4 rounded-full border border-line first:ml-0" style={{ background: color }} />
            ))}
          </span>
          {palette.label}
        </button>
      ))}
    </div>
  );
}
