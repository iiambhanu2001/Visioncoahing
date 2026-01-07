document.addEventListener('DOMContentLoaded', () => {

  // NAVBAR TOGGLE
  // const menuToggle = document.getElementById('menu-toggle');
  // const navLinks = document.getElementById('nav-links');
  // menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));


  // MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


  // TESTIMONIAL SLIDER
  let current = 0;
  const testimonials = document.querySelectorAll('.testimonial');
  setInterval(() => {
    testimonials.forEach(t => t.classList.remove('active'));
    current = (current + 1) % testimonials.length;
    testimonials[current].classList.add('active');
  }, 5000);

  // FORM VALIDATION
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){ alert('Please fill all required fields.'); return; }
    alert('Message sent successfully!');
    contactForm.reset();
  });

  // LAZY LOAD IMAGES
  const lazyImages = document.querySelectorAll('img.lazy');
  const lazyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        lazyObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => lazyObserver.observe(img));

 

});
setTimeout(() => {
  if (!localStorage.getItem("leadShown")) {
    document.getElementById("lead-popup").style.display = "block";
    localStorage.setItem("leadShown", true);
  }
}, 4000);

document.querySelector(".close-popup").onclick = () => {
  document.getElementById("lead-popup").style.display = "none";
};
