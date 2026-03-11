document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("sInput");
  const searchButton = document.getElementById("sBtn");
  const searchResult = document.getElementById("sResult");
  const hamburgerButton = document.getElementById("hbg");
  const navInner = document.getElementById("navInner");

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
        0: { slidesPerView: 1.08, spaceBetween: 10 },
        390: { slidesPerView: 1.22, spaceBetween: 10 },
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
  });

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
