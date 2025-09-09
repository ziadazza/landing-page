  document.addEventListener("DOMContentLoaded", function () {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));
  });
    // Mobile Menu Functions
    const mobileMenuToggler = document.getElementById('mobileMenuToggler');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    function openMobileMenu() {
      mobileMenu.classList.add('show');
      document.body.style.overflow = 'hidden'; // منع التمرير
    }

/*************  ✨ Windsurf Command ⭐  *************/
    /**
     * Closes the mobile menu and re-enables page scrolling.
     */
/*******  0284c038-f8b9-4ce3-af04-47d83cd27aa5  *******/
    function closeMobileMenu() {
      mobileMenu.classList.remove('show');
      document.body.style.overflow = 'auto'; // السماح بالتمرير مرة أخرى
    }

    // Event listeners
    mobileMenuToggler.addEventListener('click', function(e) {
      e.preventDefault();
      openMobileMenu();
    });

    mobileMenuClose.addEventListener('click', closeMobileMenu);

    // إغلاق القائمة عند الضغط على الخلفية
    mobileMenu.addEventListener('click', function(e) {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });

    // إغلاق القائمة عند الضغط على مفتاح Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    });

    // Tooltips initialization
    document.addEventListener("DOMContentLoaded", function () {
      const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
      tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));
    });
