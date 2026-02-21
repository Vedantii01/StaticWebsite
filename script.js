// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all functionality
  initSmoothScrolling();
  initMobileMenu();
  initContactForm();
  initScrollEffects();
});

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  // Get all navigation links
  const navLinks = document.querySelectorAll(".nav-link");

  // Add click event listener to each link
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault(); // Prevent default anchor behavior

      // Get the target section ID from href attribute
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        // Calculate the position considering the fixed header
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        // Smooth scroll to target position
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });

  // Also handle footer links
  const footerLinks = document.querySelectorAll(".footer-links a");
  footerLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Mobile menu functionality
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu ul");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      // Toggle active class for mobile menu
      navMenu.classList.toggle("active");

      // Animate hamburger menu
      this.classList.toggle("active");
    });
  }
}

// Close mobile menu function
function closeMobileMenu() {
  const navMenu = document.querySelector(".nav-menu ul");
  const hamburger = document.querySelector(".hamburger");

  if (navMenu && navMenu.classList.contains("active")) {
    navMenu.classList.remove("active");
    if (hamburger) {
      hamburger.classList.remove("active");
    }
  }
}

// Contact form submission
function initContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent actual form submission

      // Get form data
      const formData = new FormData(this);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");

      // Validate form data
      if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
      }

      // Validate email format
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Show success message (in real app, this would send to server)
      alert(
        `Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`
      );

      // Reset form
      this.reset();
    });
  }
}

// Order Now button functionality
function orderNow() {
  alert(
    "Welcome to Tim Hortons! Please visit our nearest location or call us to place your order. Our team is ready to serve you fresh coffee and delicious treats!"
  );
}

// Individual item order functionality
function orderItem(itemName) {
  alert(
    `Great choice! You've selected ${itemName}. Please visit our counter to complete your order or call us at (416) 123-4567 for pickup.`
  );
}

// Scroll effects for header
function initScrollEffects() {
  const header = document.querySelector(".header");
  let lastScrollTop = 0;

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add shadow to header when scrolling
    if (scrollTop > 10) {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
    } else {
      header.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
    }

    lastScrollTop = scrollTop;
  });
}

// Add active state to navigation based on scroll position
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const headerHeight = document.querySelector(".header").offsetHeight;

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - headerHeight - 100;
    const sectionHeight = section.offsetHeight;

    if (
      window.pageYOffset >= sectionTop &&
      window.pageYOffset < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}

// Update active navigation link on scroll
window.addEventListener("scroll", updateActiveNavLink);

// Add loading animation for menu cards
function animateMenuCards() {
  const menuCards = document.querySelectorAll(".menu-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 100);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  menuCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(card);
  });
}

// Initialize animations when page loads
window.addEventListener("load", function () {
  animateMenuCards();
});

// Add hover effect for social media links
document.addEventListener("DOMContentLoaded", function () {
  const socialIcons = document.querySelectorAll(".social-icon");

  socialIcons.forEach((icon) => {
    icon.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.1) translateY(-2px)";
    });

    icon.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) translateY(0)";
    });
  });
});

// Add keyboard navigation support
document.addEventListener("keydown", function (e) {
  // Press Escape to close mobile menu
  if (e.key === "Escape") {
    closeMobileMenu();
  }

  // Press Ctrl+Enter to submit contact form when form is focused
  if (e.ctrlKey && e.key === "Enter") {
    const activeElement = document.activeElement;
    if (
      activeElement &&
      activeElement.form &&
      activeElement.form.id === "contactForm"
    ) {
      activeElement.form.dispatchEvent(new Event("submit"));
    }
  }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debouncing to scroll events
const debouncedScroll = debounce(updateActiveNavLink, 100);
window.addEventListener("scroll", debouncedScroll);

// Add print-friendly styles
window.addEventListener("beforeprint", function () {
  document.body.classList.add("printing");
});

window.addEventListener("afterprint", function () {
  document.body.classList.remove("printing");
});

// Console welcome message
console.log(
  "%cWelcome to Tim Hortons Website!",
  "color: #dc2f2f; font-size: 20px; font-weight: bold;"
);
console.log(
  "%cAlways Fresh. Always Delicious.",
  "color: #333; font-size: 14px;"
);
