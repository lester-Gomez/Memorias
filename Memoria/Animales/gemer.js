const images = [
  { src: "Animales/buo.jpg", name: "Búho" },
  { src: "Animales/delfin.jpg", name: "Delfín" },
  { src: "Animales/elefante.webp", name: "Elefante" },
  { src: "Animales/foca.jpg", name: "Foca" },
  { src: "Animales/jirafa.webp", name: "Jirafa" },
  { src: "Animales/leon.jpg", name: "León" },
  { src: "Animales/mono.webp", name: "Mono" },
  { src: "Animales/oso.jpg", name: "Oso" },
  { src: "Animales/panda.jpg", name: "Panda" },
  { src: "Animales/sapo.jpg", name: "Sapo" },
  { src: "Animales/sebra.jpg", name: "Cebra" },
  { src: "Animales/venado.jpg", name: "Venado" }
];

// ---------- Variables del juego ----------
let level = 1;
let matches = 0;
let lastSpoken = ""; // Para evitar repetir la misma palabra si se repite rápidamente

// ---------- Elementos del DOM ----------
const left  = document.getElementById('left');
const right = document.getElementById('right');
const msg   = document.getElementById('message');
const nxt   = document.getElementById('nextLevel');
const prev  = document.getElementById('prevLevel');
const lvlButtons = document.querySelectorAll('.lvlBtn');

// ---------- Función para hablar ----------
function speak(text) {
  // Evitar repetir la misma palabra si se arrastra varias veces seguidas
  if (text === lastSpoken) return;
  lastSpoken = text;

  // Detener cualquier voz anterior antes de hablar
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';   // Español
  utterance.volume = 0.8;     // Volumen suave
  utterance.rate = 0.85;      // Un poco más lenta para mejor comprensión
  utterance.pitch = 1.1;      // Voz más natural
  speechSynthesis.speak(utterance);
}

// ---------- Cambiar nivel ----------
function setLevel(n) {
  level = Math.max(1, Math.min(12, n));
  createBoard();

  // Anunciar nivel
  speak(`Nivel ${level}`);
}

// ---------- Crear tablero ----------
function createBoard() {
  // Limpiar elementos anteriores
  left.innerHTML  = '';
  right.innerHTML = '';
  matches = 0;
  msg.textContent = '';
  nxt.style.display = 'none';

  // Preparar imágenes del nivel actual
  const levelImages = images.slice(0, level);
  const shuffled = [...levelImages].sort(() => Math.random() - 0.5);

  // ---------- Lado derecho → tarjetas fijas ----------
  levelImages.forEach(obj => {
    const card = document.createElement('div');
    card.className = 'card target';
    card.dataset.src = obj.src;
    card.innerHTML = `<img src="${obj.src}" alt="${obj.name}"><br><span>${obj.name}</span>`;

    // Permitir soltar
    card.addEventListener('dragover', e => e.preventDefault());
    card.addEventListener('drop', drop);

    right.appendChild(card);
  });

  // ---------- Lado izquierdo → arrastrables ----------
  shuffled.forEach(obj => {
    const card = document.createElement('div');
    card.className = 'card draggable';
    card.draggable = true;
    card.dataset.src = obj.src;
    card.innerHTML = `<img src="${obj.src}" alt="${obj.name}"><br><span>${obj.name}</span>`;

    // Al arrastrar, pronunciar el nombre
    card.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text', obj.src);
      speak(obj.name);
    });

    left.appendChild(card);
  });
}

// ---------- Función drop ----------
function drop(e) {
  e.preventDefault();
  const target = e.currentTarget;

  // Si ya está emparejado, no hacer nada
  if (target.classList.contains('ok')) return;

  const dragged = e.dataTransfer.getData('text');

  if (dragged === target.dataset.src) {
    target.classList.add('ok');
    matches++;
    msg.textContent = `¡Bien! ${matches}/${level}`;

    // Buscar el objeto para pronunciar el nombre correcto
    const matchedObj = images.find(img => img.src === dragged);
    if (matchedObj) speak(matchedObj.name);

    // Eliminar la tarjeta arrastrada
    const draggedCard = [...left.children].find(c => c.dataset.src === dragged);
    if (draggedCard) draggedCard.remove();

    // Pequeña animación
    setTimeout(() => target.remove(), 300);

    // Si completó el nivel
    if (matches === level) {
      msg.textContent = '¡Nivel terminado!';
      nxt.style.display = 'inline-block';
      speak('¡Muy bien! Nivel terminado');
    }
  } else {
    msg.textContent = 'No es igual, intenta otra vez';
    speechSynthesis.cancel(); // Cancelar voz anterior antes del aviso
    speak('Intenta otra vez');
  }
}

// ---------- Botones ----------
nxt.addEventListener('click', () => setLevel(level + 1));
prev.addEventListener('click', () => setLevel(level - 1));

lvlButtons.forEach(btn => {
  btn.addEventListener('click', () => setLevel(parseInt(btn.dataset.lvl)));
});

// ---------- Inicio ----------
setLevel(1);