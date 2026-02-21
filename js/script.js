document.addEventListener("DOMContentLoaded", function () {
  
    /* ================= FAQ ================= */

    const faqTabs = document.querySelectorAll(".faq-tab");
    const returnsGroup = document.querySelector(".returns-group");
    const shippingGroup = document.querySelector(".shipping-group");

    /* DEFAULT = RETURNS */
    faqTabs.forEach(tab => tab.classList.remove("active"));
    faqTabs[2].classList.add("active");

    returnsGroup.classList.add("active-group");
    shippingGroup.classList.remove("active-group");

    /* TAB SWITCH */
    faqTabs.forEach((tab, index) => {

      tab.addEventListener("click", function () {

        if (index !== 1 && index !== 2) return;

        faqTabs.forEach(t => t.classList.remove("active"));
        this.classList.add("active");

        document.querySelectorAll(".faq-item").forEach(item => {
          item.classList.remove("active");
        });

        if (index === 2) { // RETURNS
          returnsGroup.classList.add("active-group");
          shippingGroup.classList.remove("active-group");

          returnsGroup.querySelector(".faq-item").classList.add("active");
        }

        if (index === 1) { // SHIPPING
          shippingGroup.classList.add("active-group");
          returnsGroup.classList.remove("active-group");

          shippingGroup.querySelector(".faq-item").classList.add("active");
        }

      });

    });

    /* ACCORDION */
    document.addEventListener("click", function(e){

      const question = e.target.closest(".faq-question");
      if (!question) return;

      const item = question.parentElement;

      if (item.classList.contains("disabled")) return;

      item.classList.toggle("active");

    });

    /* ================= LANGUAGE DROPDOWN ================= */
    const langBtn = document.getElementById("langBtn");
    const menu = document.getElementById("langMenu");
  
    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      menu.style.display =
        menu.style.display === "block" ? "none" : "block";
    });
  
    document.addEventListener("click", function () {
      menu.style.display = "none";
    });

   /* ================= EDITORIAL HOVER ================= */

   const editorialItem = document.querySelector(".editorial-item");
   const editorialOverlay = document.getElementById("editorialOverlay");
   const editorialContent = document.querySelector(".editorial-content");
   
   editorialItem.addEventListener("mouseenter", function () {
    const rect = editorialItem.getBoundingClientRect();
    editorialOverlay.classList.add("active");
    editorialContent.style.top = rect.top + "px";
    editorialContent.style.left = rect.left + "px";
   });
   
   editorialOverlay.addEventListener("mouseleave", function () {
     editorialOverlay.classList.remove("active");
   });

   /* ================= COLLECTION 01 HOVER VIDEO ================= */

   const collectionWrapper = document.querySelector(".collection01-media-wrapper");
   const collectionVideo = document.querySelector(".collection01-video");

   if (collectionWrapper && collectionVideo) {

     collectionWrapper.addEventListener("mouseenter", function () {
       collectionVideo.play();
     });

     collectionWrapper.addEventListener("mouseleave", function () {
       collectionVideo.pause();
       collectionVideo.currentTime = 0;
     });

   }

   /* ================= MOBILE MENU TOGGLE ================= */

  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = document.getElementById("closeMenu");

  hamburger.addEventListener("click", function () {
    mobileMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
    document.body.classList.toggle("menu-open");

    if (mobileMenu.classList.contains("active")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  });

  /* ================= MOBILE EDITORIAL TOGGLE ================= */

  const mobileEditorial = document.querySelector(".mobile-editorial");
  const mobileEditorialTrigger = document.querySelector(".mobile-editorial-trigger");

  if (mobileEditorialTrigger) {
    mobileEditorialTrigger.addEventListener("click", function () {
      mobileEditorial.classList.toggle("active");
    });
  }

});

/* ================= GLOBAL SCROLL SYSTEM ================= */

window.addEventListener("scroll", function () {

  const heroBlend = document.querySelector(".hero-blend");

  const newWrapper = document.querySelector(".new-image-wrapper");
  const newLabel = document.querySelector(".new-label");

  const bestsellerWrapper = document.querySelector(".bestseller-video-wrapper");
  const bestsellerLabel = document.querySelector(".bestseller-label");

  /* ---------- HERO SHRINK ---------- */
  if (heroBlend) {
    heroBlend.classList.toggle("shrink", window.scrollY > 0);
  }

  const headerHeight = document.querySelector(".sticky-header").offsetHeight;
  const viewportCenter = (window.innerHeight - headerHeight) / 2 + headerHeight;

  /* ================= NEW STICKY ================= */
if (newWrapper && newLabel) {

  const rect = newWrapper.getBoundingClientRect();
  const headerHeight = document.querySelector(".sticky-header").offsetHeight;

  if (window.innerWidth <= 768) {

    // MOBILE
    if (rect.top <= headerHeight && rect.bottom > headerHeight) {
      newLabel.classList.add("sticky-active");
    } else {
      newLabel.classList.remove("sticky-active");
    }

  } else {

    // DESKTOP
    const wrapperCenter = rect.top + rect.height / 2;
    const triggerPoint = (window.innerHeight - headerHeight) / 2 + headerHeight;

    if (wrapperCenter <= triggerPoint && rect.bottom > triggerPoint) {
      newLabel.classList.add("sticky-active");
    } else {
      newLabel.classList.remove("sticky-active");
    }

  }
}

  /* ================= BESTSELLER STICKY ================= */
  if (bestsellerWrapper && bestsellerLabel) {

    const rect = bestsellerWrapper.getBoundingClientRect();
    const wrapperCenter = rect.top + rect.height / 2;

    if (wrapperCenter <= viewportCenter) {
      bestsellerLabel.classList.add("sticky-active");
    } else {
      bestsellerLabel.classList.remove("sticky-active");
    }

    if (rect.bottom < viewportCenter) {
      bestsellerLabel.classList.remove("sticky-active");
    }
  }

});


const select = document.getElementById("subjectSelect");
const trigger = select.querySelector(".custom-select-trigger");
const options = select.querySelectorAll(".custom-option");

trigger.addEventListener("click", () => {
  select.classList.toggle("active");
});

options.forEach(option => {
  option.addEventListener("click", () => {
    trigger.innerHTML = option.textContent + '<span class="arrow">▾</span>';
    select.classList.remove("active");
  });
});

document.addEventListener("click", (e) => {
  if (!select.contains(e.target)) {
    select.classList.remove("active");
  }
});