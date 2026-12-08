(() => {
  const pages = [...document.querySelectorAll("[data-screen]")];
  const navItems = [...document.querySelectorAll("[data-page]")];
  const search = document.getElementById("searchForm");
  const searchExpand = document.getElementById("searchExpand");
  const searchInput = document.getElementById("searchInput");
  const toast = document.getElementById("toast");
  let activePage = "home";
  let expandedByUser = false;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function navigate(page) {
    if (page === "about" || page === "chat" || page === "conversations" || page === "profile" || page === "login" || page === "register" || page === "home") {
      activePage = page;
      pages.forEach(section => {
        const isActive = section.dataset.screen === page;
        section.hidden = !isActive;
        section.classList.toggle("active", isActive);
      });
      document.querySelectorAll(".mobile-dock [data-page]").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page || (page === "chat" && button.dataset.page === "conversations"));
      });
      window.scrollTo({ top: 0, behavior: "instant" });
      search?.classList.remove("is-collapsed");
      expandedByUser = false;
    }
  }

  navItems.forEach(item => item.addEventListener("click", event => {
    event.preventDefault();
    navigate(item.dataset.page);
  }));

  function updateSearchState() {
    if (!search || activePage !== "home") return;
    if (window.scrollY > 220 && !expandedByUser) {
      search.classList.add("is-collapsed");
    } else {
      search.classList.remove("is-collapsed");
    }
  }
  window.addEventListener("scroll", updateSearchState, { passive: true });

  searchExpand?.addEventListener("click", () => {
    expandedByUser = true;
    search.classList.remove("is-collapsed");
    searchInput?.focus();
  });

  search?.addEventListener("submit", event => {
    event.preventDefault();
    const term = searchInput.value.trim();
    showToast(term ? `Pesquisa por: ${term}` : "Digite algo para pesquisar.");
  });

  document.querySelectorAll(".suggestion-card, .filter").forEach(button => {
    button.addEventListener("click", () => {
      if (button.classList.contains("filter")) {
        document.querySelectorAll(".filter").forEach(filter => filter.classList.remove("active"));
        button.classList.add("active");
      } else {
        showToast(`Destaque selecionado: ${button.dataset.filter}`);
      }
    });
  });

  document.querySelectorAll(".post-actions button").forEach(button => {
    button.addEventListener("click", () => showToast("As interações serão ativadas na próxima etapa."));
  });
  document.querySelector(".dock-publish")?.addEventListener("click", () => showToast("A publicação será habilitada na próxima etapa."));
  updateSearchState();
})();