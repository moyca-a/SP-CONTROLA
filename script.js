(() => {
  const pages = [...document.querySelectorAll("[data-screen]")];
  const navItems = [...document.querySelectorAll("[data-page]")];
  const search = document.getElementById("searchForm");
  const searchExpand = document.getElementById("searchExpand");
  const searchInput = document.getElementById("searchInput");
  const toast = document.getElementById("toast");
  const feedEmpty = document.getElementById("feedEmpty");
  let activePage = "home";
  let expandedByUser = false;
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function navigate(page) {
    const target = pages.find(section => section.dataset.screen === page);
    if (!target) return;
    activePage = page;
    pages.forEach(section => {
      const isActive = section === target;
      section.hidden = !isActive;
      section.classList.toggle("active", isActive);
    });
    document.querySelectorAll(".mobile-dock [data-page], .top-links [data-page]").forEach(button => {
      button.classList.toggle("active", button.dataset.page === page);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    search?.classList.remove("is-collapsed");
    expandedByUser = false;
  }

  navItems.forEach(item => item.addEventListener("click", event => {
    event.preventDefault();
    navigate(item.dataset.page);
  }));

  function updateSearchState() {
    if (!search || activePage !== "home" || window.innerWidth <= 700) return;
    if (window.scrollY > 280 && !expandedByUser) search.classList.add("is-collapsed");
    else search.classList.remove("is-collapsed");
  }
  window.addEventListener("scroll", updateSearchState, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth <= 700) search?.classList.remove("is-collapsed");
    else updateSearchState();
  });

  searchExpand?.addEventListener("click", () => {
    expandedByUser = true;
    search?.classList.remove("is-collapsed");
    searchInput?.focus();
  });

  search?.addEventListener("submit", event => {
    event.preventDefault();
    const term = searchInput?.value.trim();
    showToast(term ? `Pesquisa: ${term}` : "Digite algo para pesquisar.");
  });

  document.querySelectorAll(".suggestion-card").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".suggestion-card").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  document.querySelector(".dock-publish")?.addEventListener("click", () => {
    showToast("A publicação será conectada ao sistema de postagem.");
  });

  // The current uploaded project has no connected post data source yet.
  if (feedEmpty) feedEmpty.hidden = false;
  updateSearchState();
})();
