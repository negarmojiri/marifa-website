document.addEventListener("DOMContentLoaded", () => {
  const toggler = document.querySelector(".navbar-toggler");
  const collapse = document.getElementById("navbarSupportedContent");

  if (toggler && collapse) {
    collapse.addEventListener("show.bs.collapse", () => {
      toggler.classList.add("open");
    });

    collapse.addEventListener("hide.bs.collapse", () => {
      toggler.classList.remove("open");
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const collapse = document.getElementById("navbarSupportedContent");
  const searchForm = document.querySelector(".navbar form");

  if (collapse && searchForm) {
    collapse.addEventListener("show.bs.collapse", () => {
      searchForm.style.display = "none";
    });
    collapse.addEventListener("hide.bs.collapse", () => {
      searchForm.style.display = "flex";
    });
  }
});

// Fade-in animation on scroll
document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-up");

  const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach(el => appearOnScroll.observe(el));
});

// Portfolio Filtering and Modal
document.addEventListener("DOMContentLoaded", () => {
  // Filter functionality
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove("active"));
      // Add active class to clicked button
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      portfolioItems.forEach(item => {
        if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
          }, 100);
        } else {
          item.style.opacity = "0";
          item.style.transform = "translateY(20px)";
          setTimeout(() => {
            item.style.display = "none";
          }, 400);
        }
      });
    });
  });

  // Modal functionality
  const modal = document.getElementById("portfolioModal");
  const viewButtons = document.querySelectorAll(".view-btn");
  const closeModal = document.querySelector(".modal-close");

  viewButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const projectId = button.getAttribute("data-project");
      const portfolioItem = button.closest(".portfolio-item");
      const portfolioCard = portfolioItem.querySelector(".portfolio-card");

      const imageSrc = portfolioCard.querySelector("img").src;
      const title = portfolioCard.querySelector("h3").textContent;
      const description = portfolioCard.querySelector("p").textContent;
      const meta = portfolioCard.querySelector(".portfolio-meta").innerHTML;
      const tags = portfolioCard.querySelector(".portfolio-tags").innerHTML;

      document.getElementById("modalImage").src = imageSrc;
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalDescription").textContent = description;
      document.getElementById("modalMeta").innerHTML = meta;
      document.getElementById("modalTags").innerHTML = tags;

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
});

// رفع مشکل بستن ناوبار در موبایل
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const navLinks = document.querySelectorAll('.nav-link');

  // بستن منو با کلیک روی لینک‌ها
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 769) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // بستن منو با کلیک خارج از آن
  document.addEventListener('click', function(event) {
    const isClickInsideNavbar = document.querySelector('.navbar').contains(event.target);
    if (!isClickInsideNavbar && window.innerWidth < 769 && navbarCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// رفع مشکل ناوبار در موبایل
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const navLinks = document.querySelectorAll('.nav-link, .dropdown-item');

  // ایجاد overlay
  const overlay = document.createElement('div');
  overlay.className = 'navbar-overlay';
  document.body.appendChild(overlay);

  // مدیریت کلیک روی هامبورگر
  navbarToggler.addEventListener('click', function() {
    navbarCollapse.classList.toggle('show');
    overlay.classList.toggle('active');
    document.body.style.overflow = navbarCollapse.classList.contains('show') ? 'hidden' : '';
  });

  // بستن منو با کلیک روی لینک‌ها
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 769) {
        navbarCollapse.classList.remove('show');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // بستن منو با کلیک روی overlay
  overlay.addEventListener('click', function() {
    navbarCollapse.classList.remove('show');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  // بستن منو با کلیک روی دکمه بستن
  navbarCollapse.addEventListener('click', function(e) {
    if (e.target === this || e.target.classList.contains('navbar-collapse')) {
      navbarCollapse.classList.remove('show');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

//////////////////////////////////contact page
// فرم تماس
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // در اینجا کد ارسال فرم به سرور قرار می‌گیرد
  // برای نمونه، یک پیام موفقیت نشان می‌دهیم

  const submitBtn = this.querySelector('.submit-btn');
  const originalText = submitBtn.innerHTML;

  // شبیه‌سازی ارسال
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ارسال...';
  submitBtn.disabled = true;

  setTimeout(() => {
    alert('درخواست شما با موفقیت ثبت شد! در اسرع وقت با شما تماس خواهیم گرفت.');
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    this.reset();
  }, 1500);
});

// افزودن کلاس active به نویگیشن
document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});