document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dots .dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const progressLine = document.getElementById("sliderProgressLine");
  const rotatorItems = document.querySelectorAll(".rotator-item");

  let currentSlide = 0;
  let slideTimer;
  let rotatorIndex = 0;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  function resetProgressLine() {
    if (!progressLine) return;
    progressLine.style.transition = "none";
    progressLine.style.width = "0%";
    void progressLine.offsetWidth;
    progressLine.style.transition = "width 5s linear";
    progressLine.style.width = "100%";
  }

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
    resetProgressLine();
  }

  function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 5000);
  }

  if (slides.length) {
    resetProgressLine();
    startAutoSlide();

    prevBtn?.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      startAutoSlide();
    });

    nextBtn?.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      startAutoSlide();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.index));
        startAutoSlide();
      });
    });
  }

  if (rotatorItems.length > 1) {
    setInterval(() => {
      rotatorItems[rotatorIndex].classList.remove("active");
      rotatorIndex = (rotatorIndex + 1) % rotatorItems.length;
      rotatorItems[rotatorIndex].classList.add("active");
    }, 3200);
  }

  const revealTargets = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const value = target * (1 - Math.pow(1 - progress, 3));
          el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value);
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = isDecimal ? target.toFixed(1) : target;
          }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));

  const enquiryModal = document.getElementById("enquiryModal");
  enquiryModal?.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    const title = trigger?.getAttribute("data-title") || "Enquire Now";
    document.getElementById("enquiryModalTitle").textContent = title;
  });

  const planPreviewModal = document.getElementById("planPreviewModal");
  planPreviewModal?.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    document.getElementById("planModalTitle").textContent = trigger?.getAttribute("data-plan-title") || "Plan Preview";
    document.getElementById("planModalImage").src = trigger?.getAttribute("data-plan-img") || "";
  });

  
});

function applyResponsiveHeroBanners() {
  const isMobile = window.innerWidth < 768;
  document.querySelectorAll(".hero-slide").forEach((slide) => {
    const desktopImg = slide.dataset.desktopBg;
    const mobileImg = slide.dataset.mobileBg;
    const targetImg = isMobile && mobileImg ? mobileImg : desktopImg;
    if (targetImg && slide.style.backgroundImage !== `url("${targetImg}")`) {
      slide.style.backgroundImage = `url("${targetImg}")`;
    }
  });
}

applyResponsiveHeroBanners();
window.addEventListener("resize", applyResponsiveHeroBanners);

const mobileStickyCta = document.getElementById("mobileStickyCta");
const heroSection = document.getElementById("hero");

function toggleMobileStickyCta() {
  if (!mobileStickyCta) return;

  const isMobile = window.innerWidth < 768;
  const scrolledLittle = window.scrollY > 100;

  if (isMobile && scrolledLittle) {
    mobileStickyCta.classList.add("is-visible");
    document.body.classList.add("has-mobile-sticky-cta");
  } else {
    mobileStickyCta.classList.remove("is-visible");
    document.body.classList.remove("has-mobile-sticky-cta");
  }
}

toggleMobileStickyCta();
window.addEventListener("scroll", toggleMobileStickyCta, { passive: true });
window.addEventListener("resize", toggleMobileStickyCta);