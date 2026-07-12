(() => {
  "use strict";

  // Configuração
  const whatsNumber = window.SALAO_WHATS?.numero || "5599999999999";
  const whatsMessage = "Olá! Vim pelo site do Studio Hair & Co. e gostaria de um horário.";

  function buildWhatsLink(number, message) {
    const cleanNumber = number.replace(/[^\d]/g, "");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  }

  // Menu
  function initMenu() {
    const menuButton = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");

    if (!menuButton || !menu) return;

    function setMenuState(isOpen) {
      menu.classList.toggle("open", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    }

    menuButton.addEventListener("click", () => {
      setMenuState(!menu.classList.contains("open"));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setMenuState(false);
        menuButton.focus();
      }
    });
  }

  // Abas
  function initTabs() {
    const tabList = document.querySelector('[role="tablist"]');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function activateTab(selectedTab) {
      tabs.forEach((tab) => {
        const isSelected = tab === selectedTab;
        const panelId = tab.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;

        tab.classList.toggle("active", isSelected);
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;

        if (panel) {
          panel.classList.toggle("active", isSelected);
          panel.hidden = !isSelected;
        }
      });
    }

    function selectByIndex(index) {
      const selectedTab = tabs[(index + tabs.length) % tabs.length];
      activateTab(selectedTab);
      selectedTab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        switch (event.key) {
          case "ArrowLeft":
            event.preventDefault();
            selectByIndex(index - 1);
            break;
          case "ArrowRight":
            event.preventDefault();
            selectByIndex(index + 1);
            break;
          case "Home":
            event.preventDefault();
            selectByIndex(0);
            break;
          case "End":
            event.preventDefault();
            selectByIndex(tabs.length - 1);
            break;
          case "Enter":
          case " ":
            event.preventDefault();
            activateTab(tab);
            break;
          default:
            break;
        }
      });
    });
  }

  // Galeria e lightbox
  function initGallery() {
    const triggers = Array.from(document.querySelectorAll(".gallery-trigger"));
    if (!triggers.length) return;

    let currentIndex = 0;
    let lastTrigger = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Visualização ampliada da galeria");

    const content = document.createElement("div");
    content.className = "lightbox-content";

    const closeButton = document.createElement("button");
    closeButton.className = "close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Fechar (Esc)");
    closeButton.textContent = "×";

    const previousButton = document.createElement("button");
    previousButton.className = "nav prev btn";
    previousButton.type = "button";
    previousButton.setAttribute("aria-label", "Anterior");
    previousButton.textContent = "‹";

    const lightboxImage = document.createElement("img");
    lightboxImage.alt = "";

    const nextButton = document.createElement("button");
    nextButton.className = "nav next btn";
    nextButton.type = "button";
    nextButton.setAttribute("aria-label", "Próxima");
    nextButton.textContent = "›";

    content.append(closeButton, previousButton, lightboxImage, nextButton);
    lightbox.append(content);
    document.body.append(lightbox);

    function setImage(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const image = triggers[currentIndex].querySelector("img");
      if (!image) return;

      lightboxImage.src = image.dataset.full || image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
    }

    function showPrevious() {
      setImage(currentIndex - 1);
    }

    function showNext() {
      setImage(currentIndex + 1);
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger;
      setImage(index);
      lightbox.classList.add("open");
      document.body.classList.add("no-scroll");
      closeButton.focus();
    }

    function closeLightbox() {
      if (!lightbox.classList.contains("open")) return;

      lightbox.classList.remove("open");
      document.body.classList.remove("no-scroll");
      lightboxImage.src = "";
      lastTrigger?.focus();
    }

    function trapFocus(event) {
      if (event.key !== "Tab") return;

      const focusableElements = [closeButton, previousButton, nextButton];
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    triggers.forEach((trigger, index) => {
      trigger.addEventListener("click", () => openLightbox(index, trigger));
    });

    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", showPrevious);
    nextButton.addEventListener("click", showNext);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
      trapFocus(event);
    });

    lightbox.addEventListener("touchstart", (event) => {
      if (!event.touches.length) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
      touchEndX = touchStartX;
      touchEndY = touchStartY;
    }, { passive: true });

    lightbox.addEventListener("touchmove", (event) => {
      if (!event.touches.length) return;
      touchEndX = event.touches[0].clientX;
      touchEndY = event.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener("touchend", () => {
      const horizontalDistance = touchEndX - touchStartX;
      const verticalDistance = touchEndY - touchStartY;

      if (Math.abs(horizontalDistance) > Math.abs(verticalDistance) && Math.abs(horizontalDistance) > 40) {
        if (horizontalDistance < 0) showNext();
        else showPrevious();
      }
    });
  }

  // WhatsApp
  function initWhatsApp() {
    const whatsButton = document.getElementById("wppFloatBtn");
    if (whatsButton) {
      whatsButton.href = buildWhatsLink(whatsNumber, whatsMessage);
    }
  }

  // Inicialização
  function initYear() {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  initMenu();
  initTabs();
  initGallery();
  initWhatsApp();
  initYear();
})();
