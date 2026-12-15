// Shared Tailwind theme for every page (loaded right after the Tailwind CDN script).
tailwind.config = { theme: { extend: {
  fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
  colors: { ink: "#0b1020", panel: "#121a33", line: "#24304f", brand: "#7c9cff", mint: "#5eead4" },
} } };
