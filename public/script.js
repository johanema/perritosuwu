// ===== Datos de los Perritos =====
const perritos = [
  {
    id: 1,
    nombre: "Max",
    edad: "2 años",
    raza: "Golden Retriever",
    tamaño: "grande",
    emoji: "🐕",
    descripcion: "Max es un perrito muy cariñoso y juguetón. Le encanta correr y jugar con pelotas. Es perfecto para familias activas.",
    personalidad: "Alegre, leal y muy sociable con otros perros y personas."
  },
  {
    id: 2,
    nombre: "Luna",
    edad: "1 año",
    raza: "Beagle",
    tamaño: "mediano",
    emoji: "🐶",
    descripcion: "Luna es curiosa y aventurera. Tiene un olfato increíble y le encanta explorar. Ideal para familias con niños.",
    personalidad: "Curiosa, amigable y muy inteligente."
  },
  {
    id: 3,
    nombre: "Rocky",
    edad: "3 años",
    raza: "Bulldog Francés",
    tamaño: "pequeno",
    emoji: "🐕‍🦺",
    descripcion: "Rocky es tranquilo y le encanta acurrucarse en el sofá. Perfecto para departamentos pequeños.",
    personalidad: "Tranquilo, amoroso y muy gracioso."
  },
  {
    id: 4,
    nombre: "Bella",
    edad: "6 meses",
    raza: "Labrador",
    tamaño: "grande",
    emoji: "🦮",
    descripcion: "Bella es una cachorrita llena de energía. Está aprendiendo trucos nuevos todos los días.",
    personalidad: "Energética, juguetona y muy inteligente."
  },
  {
    id: 5,
    nombre: "Coco",
    edad: "4 años",
    raza: "Poodle",
    tamaño: "pequeno",
    emoji: "🐩",
    descripcion: "Coco es elegante y muy bien portada. Le encanta ser peinada y recibir mimos.",
    personalidad: "Elegante, cariñosa y muy obediente."
  },
  {
    id: 6,
    nombre: "Thor",
    edad: "2 años",
    raza: "Pastor Alemán",
    tamaño: "grande",
    emoji: "🐕",
    descripcion: "Thor es valiente y protector. Ideal para familias que buscan un guardián cariñoso.",
    personalidad: "Protector, leal y muy inteligente."
  },
  {
    id: 7,
    nombre: "Milo",
    edad: "1 año",
    raza: "Corgi",
    tamaño: "mediano",
    emoji: "🐶",
    descripcion: "Milo es divertido y tiene mucha personalidad. Sus patitas cortas y su sonrisa te robarán el corazón.",
    personalidad: "Divertido, activo y muy expresivo."
  },
  {
    id: 8,
    nombre: "Lola",
    edad: "8 meses",
    raza: "Chihuahua",
    tamaño: "pequeno",
    emoji: "🐕",
    descripcion: "Lola es pequeña pero con un gran corazón. Le encanta ser llevada en brazos y recibir atención.",
    personalidad: "Valiente, cariñosa y muy leal."
  }
];

// ===== Elementos del DOM =====
const perritosGrid = document.getElementById('perritosGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const modal = document.getElementById('adoptModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');
const testimoniosSlider = document.getElementById('testimoniosSlider');
const sliderDots = document.getElementById('sliderDots');

// ===== Funciones =====

// Renderizar perritos
function renderPerritos(filtro = 'todos') {
  const perritosFiltrados = filtro === 'todos' 
    ? perritos 
    : perritos.filter(p => p.tamaño === filtro);

  perritosGrid.innerHTML = perritosFiltrados.map(perrito => `
    <article class="perrito-card animate-on-scroll" data-id="${perrito.id}">
      <div class="perrito-image">
        ${perrito.emoji}
        <span class="perrito-badge">${perrito.tamaño}</span>
      </div>
      <div class="perrito-info">
        <h3 class="perrito-name">${perrito.nombre}</h3>
        <div class="perrito-details">
          <span>📅 ${perrito.edad}</span>
          <span>🐾 ${perrito.raza}</span>
        </div>
        <p class="perrito-description">${perrito.descripcion.substring(0, 80)}...</p>
        <button class="btn btn-primary btn-adopt" data-id="${perrito.id}">Conocer más</button>
      </div>
    </article>
  `).join('');

  // Agregar event listeners a las cards
  document.querySelectorAll('.btn-adopt').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(parseInt(btn.dataset.id));
    });
  });

  // Animación de entrada
  setTimeout(() => {
    document.querySelectorAll('.perrito-card').forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('visible');
      }, index * 100);
    });
  }, 100);
}

// Abrir modal
function openModal(id) {
  const perrito = perritos.find(p => p.id === id);
  if (!perrito) return;

  modalBody.innerHTML = `
    <div class="modal-image">${perrito.emoji}</div>
    <h2 class="modal-title">${perrito.nombre}</h2>
    <div class="modal-details">
      <span>📅 ${perrito.edad}</span>
      <span>🐾 ${perrito.raza}</span>
      <span>📏 Tamaño ${perrito.tamaño}</span>
    </div>
    <p class="modal-description">${perrito.descripcion}</p>
    <p class="modal-description"><strong>Personalidad:</strong> ${perrito.personalidad}</p>
    <button class="btn btn-primary btn-full" onclick="startAdoption('${perrito.nombre}')">
      ¡Quiero adoptar a ${perrito.nombre}!
    </button>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Cerrar modal
function closeModalFunc() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Iniciar proceso de adopción
function startAdoption(nombre) {
  closeModalFunc();
  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('mensaje').value = `¡Hola! Me gustaría adoptar a ${nombre}. `;
  document.getElementById('mensaje').focus();
}

// Slider de testimonios
function initSlider() {
  const testimonios = testimoniosSlider.querySelectorAll('.testimonio-card');
  let currentSlide = 0;

  // Crear dots
  testimonios.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('slider-dot');
    if (index === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Testimonio ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    sliderDots.appendChild(dot);
  });

  function goToSlide(index) {
    testimonios[currentSlide].classList.remove('active');
    sliderDots.children[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    testimonios[currentSlide].classList.add('active');
    sliderDots.children[currentSlide].classList.add('active');
  }

  // Auto-play
  setInterval(() => {
    const nextSlide = (currentSlide + 1) % testimonios.length;
    goToSlide(nextSlide);
  }, 5000);
}

// Contador animado
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + '+';
          }
        };

        updateCounter();
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// Animación de scroll
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// ===== Event Listeners =====

// Filtros
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPerritos(btn.dataset.filter);
  });
});

// Menú móvil
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Modal
closeModal.addEventListener('click', closeModalFunc);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModalFunc();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModalFunc();
});

// Formulario de contacto
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const nombre = formData.get('nombre');
  
  // Simular envío
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Enviando...';
  submitBtn.disabled = true;

  setTimeout(() => {
    alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje. Te contactaremos pronto.`);
    contactForm.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 1500);
});

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 100) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  lastScroll = currentScroll;
});

// ===== Inicialización =====
document.addEventListener('DOMContentLoaded', () => {
  renderPerritos();
  initSlider();
  animateCounters();
  initScrollAnimations();
});

// Hacer startAdoption global
window.startAdoption = startAdoption;
