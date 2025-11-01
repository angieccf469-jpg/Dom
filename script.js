// ====== MODO OSCURO / CLARO ======
const themeSelect = document.getElementById("theme-select");
themeSelect.addEventListener("change", () => {
  document.body.dataset.theme = themeSelect.value;
});

// ====== CAMBIO DE TAMAÑO DE FUENTE ======
const fontSelect = document.getElementById("font-size");
fontSelect.addEventListener("change", () => {
  document.body.style.fontSize = fontSelect.value + "px";
});

// ====== MOSTRAR / OCULTAR TARJETAS ======
const toggleCards = document.getElementById("toggle-cards");
const cardsGrid = document.getElementById("cardsGrid");
toggleCards.addEventListener("change", () => {
  cardsGrid.style.display = toggleCards.checked ? "grid" : "none";
});

// ====== BOTONES AÑADIR AL CARRITO ======
const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // mensaje flotante
    const alert = document.createElement("div");
    alert.textContent = "🛍️ Producto añadido al carrito";
    alert.className = "cart-alert";
    document.body.appendChild(alert);

    setTimeout(() => {
      alert.remove();
    }, 2500);
  });
});

// ====== MINI CARRUSEL ======
const track = document.querySelector(".carousel-track");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;
const slides = document.querySelectorAll(".carousel-track img");

function updateCarousel() {
  const width = slides[0].clientWidth;
  track.style.transform = `translateX(-${index * width}px)`;
}

next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  updateCarousel();
});

prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  updateCarousel();
});

// ====== FORMULARIO DE CONTACTO ======
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  feedback.textContent = "✅ ¡Gracias por tu mensaje! Te responderemos pronto.";
  contactForm.reset();
  setTimeout(() => feedback.textContent = "", 4000);
});
