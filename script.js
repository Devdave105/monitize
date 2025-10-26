// Safe DOM queries (prevents 'cannot read property of null' errors)
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');
const heroCta = document.getElementById('heroCta');

// Toggle mobile menu (only if elements exist)
if (hamburgerBtn && navLinks) {
  hamburgerBtn.addEventListener('click', () => {
    const isActive = hamburgerBtn.classList.toggle('active');
    navLinks.classList.toggle('active');

    // For accessibility: update aria-expanded
    hamburgerBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
  });
}

// CTA fallback (if exists)
if (heroCta) {
  heroCta.addEventListener('click', () => {
    heroCta.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
      { duration: 320, easing: 'ease-out' }
    );
    // Replace with your on-click action later
    alert('Welcome — next we will add signup flow and ad-ready layouts.');
  });
}
// CTA Ad Button Interaction
const adCta = document.querySelector('.ad-section .cta-btn');

if (adCta) {
  adCta.addEventListener('click', () => {
    alert('Ad placement feature coming soon!');
  });
}

// CTA click interaction
const advertiseCta = document.querySelector('.advertise-section .cta-btn');

if (advertiseCta) {
  advertiseCta.addEventListener('click', () => {
    advertiseCta.textContent = 'Please Wait...';
    setTimeout(() => {
      advertiseCta.textContent = 'Start Advertising';
      alert('Advertiser registration feature coming soon!');
    }, 1000);
  });
}
const planButtons = document.querySelectorAll('.plan-btn');
planButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = 'Processing...';
    setTimeout(() => {
      btn.textContent = 'Selected!';
      alert('Thank you! Your plan setup will start soon.');
    }, 1000);
  });
});
// Real-time animated counters
const counters = document.querySelectorAll('.counter');

function animateCounters() {
  counters.forEach(counter => {
    let target = +counter.getAttribute('data-target');
    let current = +counter.innerText.replace(/,/g, '');

    // Simulate small live data changes
    const randomChange = Math.floor(Math.random() * 200) - 100; // fluctuate up/down
    let newTarget = Math.max(0, target + randomChange);

    // Smooth transition to new target
    let step = (newTarget - current) / 40;

    let count = current;
    let update = setInterval(() => {
      count += step;
      if ((step > 0 && count >= newTarget) || (step < 0 && count <= newTarget)) {
        clearInterval(update);
        count = newTarget;
      }
      counter.innerText = Math.floor(count).toLocaleString();
    }, 25);

    // Update the target attribute for next round
    counter.setAttribute('data-target', newTarget);
  });
}

// Start the animation loop
setInterval(animateCounters, 1000);

// Form feedback animation
const joinForm = document.querySelector('.join-form');

joinForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('🎉 Thank you for joining our ad network!');
  joinForm.reset();
});
// Image Slider
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let index = 0;

function showSlide(i) {
  slides.forEach(slide => (slide.style.display = 'none'));
  slides[i].style.display = 'block';
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Auto slide every 3 seconds
setInterval(nextSlide, 3000);

// Show the first slide on load
showSlide(index);

// Simple CTA button pulse effect
const ctaBtn = document.querySelector('.cta-btn');
ctaBtn.addEventListener('mouseenter', () => {
  ctaBtn.style.boxShadow = '0 0 15px rgba(0,120,255,0.4)';
});
ctaBtn.addEventListener('mouseleave', () => {
  ctaBtn.style.boxShadow = 'none';
});
// Fade-in animation for testimonials
const testimonials = document.querySelectorAll('.testimonial-card');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  },
  { threshold: 0.3 }
);

testimonials.forEach((card) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = 'all 0.8s ease';
  observer.observe(card);
});

// Contact form submission alert
document.querySelector('.contact-modern-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent successfully! Thank you for contacting us.');
  e.target.reset();
});
const subscribeForm = document.querySelector('.subscribe-form');
subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('✅ Thanks for subscribing to AdSphere insights!');
  subscribeForm.reset();
});
