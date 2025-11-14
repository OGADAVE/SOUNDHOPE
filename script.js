
  function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
    document.getElementById("hamburger").classList.toggle("active");
  }

  // Close menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById("navLinks").classList.remove("show");
      document.getElementById("hamburger").classList.remove("active");
    });
  });

  let slides = document.querySelectorAll(".slide");
  let dots = document.querySelectorAll(".dot");
  let index = 0;

  function showSlide(n) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === n);
      dots[i].classList.toggle("active", i === n);
    });
    index = n;
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
    });
  });

  setInterval(nextSlide, 5000); // auto-slide every 5 seconds

  let testimonialIndex = 0;
  const testimonials = document.querySelectorAll(".testimonial");
  const tDots = document.querySelectorAll(".testimonial-dots .dot");

  function showTestimonial(n) {
    testimonials.forEach((test, i) => {
      test.classList.toggle("active", i === n);
      tDots[i].classList.toggle("active", i === n);
    });
    testimonialIndex = n;
  }

  function nextTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
  }

  tDots.forEach((dot, i) => {
    dot.addEventListener("click", () => showTestimonial(i));
  });

  setInterval(nextTestimonial, 6000); // change every 6s

  const images = document.querySelectorAll('.choose-images img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox .close');
  const prevBtn = document.querySelector('.lightbox .prev');
  const nextBtn = document.querySelector('.lightbox .next');

  let currentIndex = 0;

  images.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentIndex = index;
      showLightbox();
    });
  });

  function showLightbox() {
  lightbox.style.display = "block";
  lightbox.classList.add("show");
  lightboxImg.src = images[currentIndex].src;
  caption.textContent = images[currentIndex].getAttribute('data-caption');
}

  function closeLightbox() {
    lightbox.style.display = "none";
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showLightbox();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    showLightbox();
  }

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  // Close on outside click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === "block") {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "Escape") closeLightbox();
    }
  });

