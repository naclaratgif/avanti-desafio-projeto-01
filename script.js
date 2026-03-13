document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("sInput");
  const searchButton = document.getElementById("sBtn");
  const searchResult = document.getElementById("sResult");
  const hamburgerButton = document.getElementById("hbg");
  const navInner = document.getElementById("navInner");
  const megaLinks = Array.from(document.querySelectorAll(".has-mega > a"));
  const footerColumns = Array.from(document.querySelectorAll(".f-col"));
  const secondaryProducts = document.getElementById("secondaryProducts");
  const avantiBanner = document.getElementById("avantiBanner");
  const newsletterSection = document.querySelector(".newsletter");
  const mobileViewport = window.matchMedia("(max-width: 768px)");

  const syncFooterAccordion = () => {
    footerColumns.forEach((column, index) => {
      const toggle = column.querySelector(".f-col-toggle");

      if (!toggle) {
        return;
      }

      const shouldOpen = !mobileViewport.matches || index === 0;

      column.classList.toggle("is-open", shouldOpen);
      toggle.setAttribute("aria-expanded", String(shouldOpen));
    });
  };

  const syncMobileLayout = () => {
    if (!secondaryProducts || !avantiBanner || !newsletterSection) {
      return;
    }

    if (mobileViewport.matches) {
      newsletterSection.before(avantiBanner);
      return;
    }

    secondaryProducts.after(avantiBanner);
  };

  const closeMobileSubmenus = () => {
    document.querySelectorAll(".nav-item.mobile-open").forEach((item) => {
      item.classList.remove("mobile-open");
    });
  };

  const syncDesktopState = () => {
    if (!mobileViewport.matches) {
      navInner.classList.remove("open");
      hamburgerButton.setAttribute("aria-expanded", "false");
      closeMobileSubmenus();
    }
  };

  const setSearchResult = () => {
    const query = searchInput.value.trim();

    if (!query) {
      searchResult.textContent = "";
      searchResult.classList.remove("show");
      return;
    }

    searchResult.textContent = `Você buscou por: '${query}'`;
    searchResult.classList.add("show");
  };

  const setBulletState = (paginationElement, activeBulletIndex) => {
    paginationElement
      .querySelectorAll(".swiper-pagination-bullet")
      .forEach((bullet, index) => {
        bullet.classList.toggle(
          "swiper-pagination-bullet-active",
          index === activeBulletIndex,
        );
      });
  };

  const createCustomPagination = (id, swiperInstance) => {
    const paginationElement = document.querySelector(
      `#${id} .swiper-pagination`,
    );

    if (!paginationElement) {
      return;
    }

    paginationElement.innerHTML = "";

    for (let index = 0; index < 3; index += 1) {
      const bullet = document.createElement("span");
      bullet.className = "swiper-pagination-bullet";

      if (index === 0) {
        bullet.classList.add("swiper-pagination-bullet-active");
      }

      bullet.addEventListener("click", () => {
        const totalSlides = swiperInstance.slides.length;
        const slideIndex = Math.floor((index / 3) * totalSlides);

        swiperInstance.slideTo(slideIndex);
        setBulletState(paginationElement, index);
      });

      paginationElement.appendChild(bullet);
    }
  };

  const bindArrowHoverState = (id) => {
    document
      .querySelectorAll(
        `#${id} .swiper-button-prev, #${id} .swiper-button-next`,
      )
      .forEach((button) => {
        const applyHoverState = () => {
          button.classList.add("is-hover");
          button.style.backgroundColor = "#1a63f0";
          button.style.borderColor = "#1a63f0";
          button.style.color = "#ffffff";
          button.style.setProperty("--nav-icon-color", "#ffffff");
          button.style.boxShadow = "0 3px 8px rgba(0,0,0,.2)";
        };

        const clearHoverState = () => {
          button.classList.remove("is-hover");
          button.style.backgroundColor = "#ffffff";
          button.style.borderColor = "#2f6df6";
          button.style.color = "#2f6df6";
          button.style.setProperty("--nav-icon-color", "#2f6df6");
          button.style.boxShadow = "0 2px 6px rgba(0,0,0,.18)";
        };

        button.addEventListener("mouseenter", applyHoverState);
        button.addEventListener("mouseleave", clearHoverState);
        button.addEventListener("pointerenter", applyHoverState);
        button.addEventListener("pointerleave", clearHoverState);
        button.addEventListener("focus", applyHoverState);
        button.addEventListener("blur", clearHoverState);
      });
  };

  const createProductSwiper = (id) => {
    const swiper = new Swiper(`#${id}`, {
      spaceBetween: 16,
      loop: false,
      navigation: {
        nextEl: `#${id} .swiper-button-next`,
        prevEl: `#${id} .swiper-button-prev`,
      },
      pagination: false,
      breakpoints: {
        0: { slidesPerView: 2, spaceBetween: 10 },
        390: { slidesPerView: 2, spaceBetween: 12 },
        480: { slidesPerView: 2, spaceBetween: 14 },
        768: { slidesPerView: 3, spaceBetween: 16 },
        1024: { slidesPerView: 4, spaceBetween: 16 },
        1280: { slidesPerView: 5, spaceBetween: 16 },
      },
      on: {
        init() {
          createCustomPagination(id, this);
        },
        slideChange() {
          const paginationElement = document.querySelector(
            `#${id} .swiper-pagination`,
          );

          if (!paginationElement) {
            return;
          }

          const totalSlides = this.slides.length;
          const activeBulletIndex = Math.min(
            2,
            Math.floor((this.activeIndex / totalSlides) * 3),
          );

          setBulletState(paginationElement, activeBulletIndex);
        },
      },
    });

    bindArrowHoverState(id);

    setTimeout(() => {
      createCustomPagination(id, swiper);
    }, 100);

    return swiper;
  };

  searchButton.addEventListener("click", setSearchResult);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      setSearchResult();
    }
  });

  hamburgerButton.addEventListener("click", () => {
    navInner.classList.toggle("open");
    hamburgerButton.setAttribute(
      "aria-expanded",
      String(navInner.classList.contains("open")),
    );
  });

  megaLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!mobileViewport.matches) {
        return;
      }

      event.preventDefault();

      const currentItem = link.parentElement;
      const shouldOpen = !currentItem.classList.contains("mobile-open");

      closeMobileSubmenus();

      if (shouldOpen) {
        currentItem.classList.add("mobile-open");
      }
    });
  });

  footerColumns.forEach((column) => {
    const toggle = column.querySelector(".f-col-toggle");

    if (!toggle) {
      return;
    }

    toggle.addEventListener("click", () => {
      if (!mobileViewport.matches) {
        return;
      }

      const shouldOpen = !column.classList.contains("is-open");

      footerColumns.forEach((item) => {
        item.classList.remove("is-open");

        const itemToggle = item.querySelector(".f-col-toggle");

        if (itemToggle) {
          itemToggle.setAttribute("aria-expanded", "false");
        }
      });

      if (shouldOpen) {
        column.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
  });

  window.addEventListener("resize", () => {
    syncDesktopState();
    syncFooterAccordion();
    syncMobileLayout();
  });
  syncDesktopState();
  syncFooterAccordion();
  syncMobileLayout();

  new Swiper("#heroSwiper", {
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    pagination: {
      el: "#heroSwiper .swiper-pagination",
      clickable: true,
    },
  });

  createProductSwiper("ps1");
  createProductSwiper("ps2");
});
