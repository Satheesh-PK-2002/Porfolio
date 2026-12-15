// Satheesh PK portfolio - menu, scroll reveal, count-up and the sample dashboard (synthetic data).
document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- mobile menu -----------------------------------------------------------------------------
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

// ---- reveal on scroll + count-up ----------------------------------------------------------------
function countUp(el) {
  const target = Number(el.dataset.count), suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target + suffix; return; }
  const start = performance.now(), ms = 900;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / ms);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("shown");
    entry.target.querySelectorAll("[data-count]").forEach(countUp);
    observer.unobserve(entry.target);
  }
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
document.getElementById("year").textContent = new Date().getFullYear();

// ---- sample dashboard (synthetic data, $M) ------------------------------------------------------
const MONTHS = ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
const ACTUAL_MONTHS = 8;                                   // Feb-Sep actual, Oct-Jan forecast
const SEASON = [0.7, 0.8, 0.9, 1.0, 1.0, 1.1, 1.1, 1.2, 1.2, 1.3, 1.4, 1.0];
const CATEGORIES = { Food: [4.2, 4.0], Consumables: [2.6, 2.8], "General Merchandise": [3.1, 2.9], Apparel: [1.4, 1.5] };  // [monthly base, plan base]

const series = (base) => SEASON.map((s) => Math.round(base * s * 10) / 10);
function data(category) {
  const names = category === "All" ? Object.keys(CATEGORIES) : [category];
  const sum = (pick) => MONTHS.map((_, i) => names.reduce((t, n) => t + series(CATEGORIES[n][pick])[i], 0));
  return { savings: sum(0), plan: sum(1) };
}
const money = (v) => `$${v.toFixed(1)}M`;

const filters = document.getElementById("demo-filters");
const planBox = document.getElementById("demo-plan");
let current = "All";
["All", ...Object.keys(CATEGORIES)].forEach((name) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "chip"; b.textContent = name;
  b.setAttribute("aria-pressed", String(name === current));
  b.addEventListener("click", () => { current = name; render(); });
  filters.appendChild(b);
});

const chart = new Chart(document.getElementById("demo-chart"), {
  type: "bar",                                             // mixed bar + line needs a root type for month labels
  data: { labels: MONTHS, datasets: [] },
  options: {
    responsive: true, maintainAspectRatio: false, animation: reduceMotion ? false : { duration: 500 },
    plugins: { legend: { labels: { color: "#cbd5e1" } },
               tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${money(c.parsed.y)}` } } },
    scales: { x: { ticks: { color: "#94a3b8" }, grid: { display: false } },
              y: { ticks: { color: "#94a3b8", callback: (v) => `$${v}M` }, grid: { color: "rgba(148,163,184,.12)" } } },
  },
});

function render() {
  const { savings, plan } = data(current);
  const ytd = savings.slice(0, ACTUAL_MONTHS).reduce((a, b) => a + b, 0);
  const fy = savings.reduce((a, b) => a + b, 0);
  const planFy = plan.reduce((a, b) => a + b, 0);
  const gap = fy - planFy, pct = (gap / planFy) * 100;
  document.getElementById("kpi-ytd").textContent = money(ytd);
  document.getElementById("kpi-fy").textContent = money(fy);
  const gapEl = document.getElementById("kpi-gap");
  gapEl.textContent = `${gap >= 0 ? "+" : "-"}${money(Math.abs(gap))} (${gap >= 0 ? "+" : ""}${pct.toFixed(0)}%)`;
  gapEl.style.color = gap >= 0 ? "#5eead4" : "#fca5a5";
  filters.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === current)));

  chart.data.datasets = [
    { type: "bar", label: "Savings (actual / forecast)", data: savings, borderRadius: 6,
      backgroundColor: savings.map((_, i) => (i < ACTUAL_MONTHS ? "#7c9cff" : "rgba(124,156,255,.35)")) },
    ...(planBox.checked ? [{ type: "line", label: "Plan", data: plan, borderColor: "#5eead4", backgroundColor: "#5eead4",
                             tension: 0.35, pointRadius: 3 }] : []),
  ];
  chart.update();
  document.getElementById("demo-summary").textContent =
    `${current}: year-to-date savings ${money(ytd)}, full-year forecast ${money(fy)}, ${gap >= 0 ? "above" : "below"} plan by ${money(Math.abs(gap))}.`;
}
planBox.addEventListener("change", render);
render();
