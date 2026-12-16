// Shared header + footer for every page (one source of truth - edit the nav here only).
(() => {
  const pages = [["index.html", "Home"], ["experience.html", "Experience"], ["projects.html", "Projects"]];
  const here = location.pathname.split("/").pop() || "index.html";
  // Clean URLs online ("github.io/" not "github.io/index.html"); local file previews still need the real file name.
  const home = location.protocol === "file:" ? "index.html" : "./";
  const hrefFor = (page) => (page === "index.html" ? home : page);
  const links = pages.map(([page, label]) =>
    `<li><a class="nav-link${page === here ? " active" : ""}" href="${hrefFor(page)}"${page === here ? ' aria-current="page"' : ""}>${label}</a></li>`).join("");

  document.getElementById("site-header").outerHTML = `
  <header class="site-header sticky top-0">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
      <a href="${home}" class="text-lg font-extrabold tracking-tight text-white">Satheesh<span class="text-brand">.</span>PK</a>
      <button id="menu-btn" class="rounded-lg border border-line px-3 py-1.5 text-sm md:hidden" aria-expanded="false" aria-controls="menu">Menu</button>
      <ul id="menu" class="hidden items-center gap-1 text-sm font-medium md:flex">
        ${links}
        <li><a class="nav-link nav-cta" href="${home}#contact">Contact</a></li>
      </ul>
    </nav>
  </header>`;

  // Transparent over the hero at the top, solid once scrolled; expose the nav height so the hero can sit behind it.
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  const measure = () => document.documentElement.style.setProperty("--nav-h", `${header.offsetHeight}px`);
  onScroll(); measure();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);

  document.getElementById("site-footer").outerHTML = `
  <footer class="border-t border-line py-10">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-slate-400">
      <p>© ${new Date().getFullYear()} Satheesh PK · Senior Analyst, Finance</p>
      <p class="flex gap-4">
        <a class="hover:text-white" href="mailto:satheeshpk5622@gmail.com">Email</a>
        <a class="hover:text-white" href="https://www.linkedin.com/in/satheesh-pk-a9a2132ab" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>
        <a class="hover:text-white" href="https://www.youtube.com/@p.k.satheesh7479" target="_blank" rel="noopener">YouTube<span class="sr-only"> (opens in a new tab)</span></a>
      </p>
    </div>
  </footer>`;
})();
