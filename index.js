document.addEventListener("DOMContentLoaded", () => {
  
  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    
    const isOpen = navLinks.classList.contains("active");
    
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });
  
  
  // Close mobile menu after clicking a link
  const links = navLinks.querySelectorAll("a");
  
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      
      menuToggle.textContent = "☰";
      
      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );
    });
  });
  
  
  // Automatically update the copyright year
  const year = document.getElementById("year");
  
  if (year) {
    year.textContent = new Date().getFullYear();
  }
  
  
  // Add a shadow to the navigation when scrolling
  const navbar = document.querySelector(".navbar");
  
  window.addEventListener("scroll", () => {
    
    if (window.scrollY > 20) {
      navbar.style.boxShadow =
        "0 4px 15px rgba(0, 0, 0, 0.08)";
    } else {
      navbar.style.boxShadow = "none";
    }
    
  });
  
});