const carData = {
  porsche: {
    name: 'Porsche',
    description: 'A refined performance grand tourer with clean surfacing, cabin comfort, and confidence at highway pace.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    specs: {
      'Engine Type': '3.0L Twin-Turbo Flat-6',
      Horsepower: '330 HP',
      'Top Speed': '270 km/h',
      '0-100 km/h': '5.3 s',
      Transmission: '8-Speed PDK',
      'Fuel Type': 'Petrol',
      Drivetrain: 'RWD',
      Weight: '1,650 kg'
    },
    bars: {
      Performance: 82,
      Luxury: 81,
      Innovation: 79,
      Exclusivity: 76
    }
  },
  bugatti: {
    name: 'Bugatti',
    description: 'A hypercar icon defined by extraordinary output, dramatic presence, and uncompromising straight-line speed.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
    specs: {
      'Engine Type': '8.0L Quad-Turbo W16',
      Horsepower: '1,479 HP',
      'Top Speed': '420 km/h',
      '0-100 km/h': '2.4 s',
      Transmission: '7-Speed Dual Clutch',
      'Fuel Type': 'Petrol',
      Drivetrain: 'AWD',
      Weight: '1,995 kg'
    },
    bars: {
      Performance: 99,
      Luxury: 88,
      Innovation: 95,
      Exclusivity: 98
    }
  },
  bmw: {
    name: 'BMW',
    description: 'A stylish coupe that balances premium comfort, responsive handling, and city-to-highway versatility.',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
    specs: {
      'Engine Type': '2.0L TwinPower Turbo',
      Horsepower: '255 HP',
      'Top Speed': '250 km/h',
      '0-100 km/h': '5.8 s',
      Transmission: '8-Speed Steptronic',
      'Fuel Type': 'Petrol',
      Drivetrain: 'RWD',
      Weight: '1,545 kg'
    },
    bars: {
      Performance: 74,
      Luxury: 80,
      Innovation: 77,
      Exclusivity: 71
    }
  },
  bmwm4: {
    name: 'BMW M4',
    description: 'A focused performance coupe with race-inspired attitude, rear-drive character, and sharp touring capability.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    specs: {
      'Engine Type': '3.0L Twin-Turbo Inline-6',
      Horsepower: '503 HP',
      'Top Speed': '290 km/h',
      '0-100 km/h': '3.9 s',
      Transmission: '8-Speed M Steptronic',
      'Fuel Type': 'Petrol',
      Drivetrain: 'RWD',
      Weight: '1,725 kg'
    },
    bars: {
      Performance: 90,
      Luxury: 76,
      Innovation: 84,
      Exclusivity: 80
    }
  },
  lamborghini: {
    name: 'Lamborghini',
    description: 'An unmistakable Italian exotic with angular styling, sharp acceleration, and a dramatic road presence.',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80',
    specs: {
      'Engine Type': '5.2L Naturally Aspirated V10',
      Horsepower: '610 HP',
      'Top Speed': '325 km/h',
      '0-100 km/h': '3.2 s',
      Transmission: '7-Speed Dual Clutch',
      'Fuel Type': 'Petrol',
      Drivetrain: 'AWD',
      Weight: '1,422 kg'
    },
    bars: {
      Performance: 93,
      Luxury: 76,
      Innovation: 82,
      Exclusivity: 90
    }
  }
};

const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.nav-menu a');
const carCards = document.querySelectorAll('.car-card');
const specCarImage = document.getElementById('specCarImage');
const specCarName = document.getElementById('specCarName');
const specCarDescription = document.getElementById('specCarDescription');
const specList = document.getElementById('specList');
const performanceBars = document.getElementById('performanceBars');
const reveals = document.querySelectorAll('.reveal');

const renderSpecs = (key) => {
  const car = carData[key];
  if (!car) return;

  specCarImage.src = car.image;
  specCarImage.alt = car.name;
  specCarName.textContent = car.name;
  specCarDescription.textContent = car.description;

  specList.innerHTML = Object.entries(car.specs)
    .map(([label, value]) => `
      <div class="spec-item">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `)
    .join('');

  performanceBars.innerHTML = Object.entries(car.bars)
    .map(([label, value]) => `
      <div class="bar-row">
        <div class="bar-head"><span>${label}</span><span>${value}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${value}%"></div></div>
      </div>
    `)
    .join('');
};

carCards.forEach((card) => {
  card.addEventListener('click', () => {
    carCards.forEach((item) => item.classList.remove('active'));
    card.classList.add('active');
    renderSpecs(card.dataset.car);
    document.getElementById('specifications').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = ((centerY - y) / centerY) * 10;

    card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
    card.style.transform =
      `perspective(1600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1600px) rotateX(0deg) rotateY(0deg) translateY(0)';
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '50%');
  });
});

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navbar.classList.toggle('menu-open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('menu-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
  const parallax = document.querySelector('.parallax');
  if (parallax) {
    parallax.style.transform = `translateY(${window.scrollY * 0.12}px)`;
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.18 });

reveals.forEach((item) => observer.observe(item));

const galleryItems = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxFullscreen = document.getElementById('lightboxFullscreen');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let lightboxIndex = 0;

const openLightbox = (index) => {
  lightboxIndex = index;
  lightboxImage.src = galleryItems[index].dataset.full;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
};

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};

const stepLightbox = (direction) => {
  lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
  lightboxImage.src = galleryItems[lightboxIndex].dataset.full;
};

galleryItems.forEach((item, index) => item.addEventListener('click', () => openLightbox(index)));
lightboxClose.addEventListener('click', closeLightbox);
lightboxFullscreen.addEventListener('click', async () => {
  if (!document.fullscreenElement) {
    await lightbox.requestFullscreen?.();
  } else {
    await document.exitFullscreen?.();
  }
});
lightboxPrev.addEventListener('click', () => stepLightbox(-1));
lightboxNext.addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') stepLightbox(-1);
  if (event.key === 'ArrowRight') stepLightbox(1);
});

const testimonials = [...document.querySelectorAll('.testimonial-card')];
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');
let testimonialIndex = 0;
let testimonialTimer;

const showTestimonial = (index) => {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((card, i) => card.classList.toggle('active', i === testimonialIndex));
};

const startTestimonials = () => {
  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => showTestimonial(testimonialIndex + 1), 5000);
};

prevTestimonial.addEventListener('click', () => { showTestimonial(testimonialIndex - 1); startTestimonials(); });
nextTestimonial.addEventListener('click', () => { showTestimonial(testimonialIndex + 1); startTestimonials(); });
startTestimonials();

const inquiryForm = document.getElementById('inquiryForm');
const formStatus = document.getElementById('formStatus');

inquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(inquiryForm);
  const values = Object.fromEntries(formData.entries());
  const phoneValid = /^[+\d][\d\s()-]{7,}$/.test(values.phone.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());

  if (!values.name.trim() || !emailValid || !phoneValid || !values.model || !values.message.trim()) {
    formStatus.textContent = 'Please complete every field with valid contact details.';
    formStatus.style.color = '#ff8f7d';
    return;
  }

  formStatus.textContent = 'Inquiry submitted. A concierge advisor will contact you shortly.';
  formStatus.style.color = '#f2d28f';
  inquiryForm.reset();
});

renderSpecs('porsche');
showTestimonial(0);
