// DYNAMIC MOBILE MENU SETUP
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const nav = document.querySelector('nav');

  if (navbar && nav) {
    // Create Toggle Button
    const toggleBtn = document.createElement('div');
    toggleBtn.className = 'mobile-toggle';
    toggleBtn.innerHTML = '☰'; // Simple hamburger icon

    // Insert before the CTA button (last child usually) or append
    // Use insertBefore nav for better structure or just append to navbar
    navbar.insertBefore(toggleBtn, nav.nextSibling);

    // Create Overlay
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);

    // Event Listeners
    toggleBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
      overlay.classList.toggle('active');
      toggleBtn.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
    });

    overlay.addEventListener('click', () => {
      nav.classList.remove('active');
      overlay.classList.remove('active');
      toggleBtn.innerHTML = '☰';
    });

    // Close menu when a link is clicked
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        overlay.classList.remove('active');
        toggleBtn.innerHTML = '☰';
      });
    });
  }
});

// HERO ANIMATION
gsap.from(".hero-title", {
  y: 80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".hero-text", {
  y: 60,
  opacity: 0,
  duration: 1,
  delay: 0.2
});

gsap.from(".hero-buttons", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.4
});

gsap.from(".bento-card", {
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.2, // Stagger effect for cards
  delay: 0.6,
  ease: "power2.out"
});

// SCROLL REVEAL
gsap.utils.toArray(".reveal").forEach(section => {
  gsap.from(section, {
    scrollTrigger: section,
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });
});

// COUNTERS
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const inc = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});


// TESTIMONIAL SLIDER ANIMATION
const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slider-slide');
const dots = document.querySelectorAll('.dot');

if (track && slides.length > 0) {
  let currentSlide = 0;
  const slideCount = slides.length;
  const slideInterval = 5000; // 5 seconds

  function updateSlider() {
    if (!track) return;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    if (dots.length > 0) {
      dots.forEach(dot => dot.classList.remove('active'));
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    updateSlider();
  }

  // Auto Slide
  let autoSlide = setInterval(nextSlide, slideInterval);

  // Dot Click Interaction
  if (dots.length > 0) {
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        clearInterval(autoSlide); // Stop auto slide on interaction
        currentSlide = index;
        updateSlider();
        autoSlide = setInterval(nextSlide, slideInterval); // Restart
      });
    });
  }
}

// 1. FLOATING WHATSAPP BUTTON INJECTION
document.addEventListener('DOMContentLoaded', () => {
  const whatsappBtn = document.createElement('a');
  whatsappBtn.href = 'https://wa.me/918969046456';
  whatsappBtn.className = 'whatsapp-float';
  whatsappBtn.target = '_blank';
  whatsappBtn.innerHTML = '<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" style="width:35px;height:35px;">';
  document.body.appendChild(whatsappBtn);
});

// 2. CUSTOM CURSOR
const cursorDot = document.createElement('div');
cursorDot.className = 'cursor-dot';
const cursorOutline = document.createElement('div');
cursorOutline.className = 'cursor-outline';
document.body.appendChild(cursorDot);
document.body.appendChild(cursorOutline);

window.addEventListener("mousemove", function (e) {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  // Outline follows with slight delay logic or just direct for now
  cursorOutline.animate({
    left: `${posX}px`,
    top: `${posY}px`
  }, { duration: 500, fill: "forwards" });
});

// Hover Effect for Cursor
const hoverTargets = document.querySelectorAll('a, button, .service-card, .work-card, .testi-card');
hoverTargets.forEach(target => {
  target.addEventListener('mouseenter', () => {
    document.body.classList.add('hovering');
  });
  target.addEventListener('mouseleave', () => {
    document.body.classList.remove('hovering');
  });
});

// 3. FAQ ACCORDION
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    item.classList.toggle('active');
  });
});

// 4. PORTFOLIO FILTERING
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all
    filterBtns.forEach(b => b.classList.remove('active'));
    // Add to clicked
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    workCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
        // Optional: Add fade in animation here
      } else {
        card.style.display = 'none';
      }
    });
  });
});


// 5. PRELOADER
const preloader = document.querySelector('.preloader');
window.addEventListener('load', () => {
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 500);
    }
  }, 1000); // 1 second delay
});

// 6. TYPEWRITER EFFECT
const typeTextSpan = document.querySelector('.type-text');
const words = ["Websites", "Brands", "Systems", "Solutions"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter() {
  if (!typeTextSpan) return;

  const currentWord = words[wordIndex];

  if (isDeleting) {
    typeTextSpan.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 50;
  } else {
    typeTextSpan.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 150;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    typeSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500;
  }

  setTimeout(typeWriter, typeSpeed);
}
// Start typewriter
document.addEventListener('DOMContentLoaded', typeWriter);


// 7. PARTICLES
const particleContainer = document.getElementById('particles-container');
function createParticles() {
  if (!particleContainer) return;

  const particleCount = 20;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Random positioning
    const size = Math.random() * 5 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    // Random animation duration
    const duration = Math.random() * 5 + 5;
    particle.style.animationDuration = `${duration}s`;

    particleContainer.appendChild(particle);
  }
}
// 8. 3D TILT EFFECT FOR CARDS
const tiltCards = document.querySelectorAll('.service-card, .work-card, .bento-card');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  });
});

// 9. BACK TO TOP BUTTON
const backToTopBtn = document.createElement('div');
backToTopBtn.className = 'back-to-top';
backToTopBtn.innerHTML = '↑';
document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
