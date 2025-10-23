let lastSpoken = "";

function speak(text) {
  if (text === lastSpoken) return; // Evitar repetir
  lastSpoken = text;

  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.volume = 0.8;
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  speechSynthesis.speak(utterance);
}

// Hablar al pasar el mouse
document.querySelectorAll('.boton-interactivo').forEach(boton => {
  boton.addEventListener('mouseenter', () => {
    const texto = boton.getAttribute('data-text');
    speak(texto);
  });
});

// Redirección con clic
function irA(url) {
  speechSynthesis.cancel();
  window.location.href = url;
}
