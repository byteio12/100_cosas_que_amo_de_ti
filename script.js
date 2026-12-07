// EDITA AQUÍ: la primera frase es la Cosa #1, la segunda la #2, etc. (hasta 100).
const RAZONES = [
  "Amo tu sonrisa",
  "Amo tu mirada",
  "Amo tu forma de ser",
  "Amo cómo me hablas",
  "Amo cómo me escuchas",
  "Amo tu voz",
  "Amo tu risa",
  "Amo tu paciencia",
  "Amo tu forma de pensar",
  "Amo tu corazón",
  "Amo tu sinceridad",
  "Amo tu ternura",
  "Amo tu apoyo",
  "Amo tu compañía",
  "Amo tu presencia",
  "Amo cómo me haces sentir",
  "Amo tu cariño",
  "Amo tu forma de amar",
  "Amo tu dulzura",
  "Amo tu forma de escuchar",
  "Amo tus ojos",
  "Amo tu atención",
  "Amo tu apoyo en los momentos difíciles",
  "Amo tu forma de animarme",
  "Amo tu tranquilidad",
  "Amo tu energía",
  "Amo tu forma de ser conmigo",
  "Amo tu lealtad",
  "Amo tu manera de pensar",
  "Amo tu sensibilidad",
  "Amo tu esfuerzo",
  "Amo tu compromiso",
  "Amo tu forma de demostrar amor",
  "Amo tu manera de querer bonito",
  "Amo tu confianza",
  "Amo tu apoyo incondicional",
  "Amo tu calidez",
  "Amo tu forma de hacerme sentir segura",
  "Amo tu forma de hablarme con cariño",
  "Amo tu manera de mirarme cuando sonríes",
  "Amo tu pelo",
  "Amo tus labios",
  "Amo tu humildad",
  "Amo tu empatía",
  "Amo tu creatividad",
  "Amo tu entusiasmo",
  "Amo tu forma de sorprenderme",
  "Amo tu forma de cuidarnos",
  "Amo tu paciencia conmigo",
  "Amo tu manera de estar siempre",
  "Amo tu autenticidad",
  "Amo tu forma de ser tú",
  "Amo tu bondad",
  "Amo tu forma de quererme",
  "Amo tu apoyo diario",
  "Amo tu tranquilidad cuando estoy contigo",
  "Amo tu forma de entenderme",
  "Amo tu respeto por mis sentimientos",
  "Amo tu manera de demostrar interés",
  "Amo tu forma de hacerme reír",
  "Amo tu inteligencia",
  "Amo tu ternura cuando menos lo espero",
  "Amo tu forma de abrazar",
  "Amo tu manera de mirarme en silencio",
  "Amo tu cariño constante",
  "Amo tu forma de hacerme sentir especial",
  "Amo tu entrega",
  "Amo tu actitud",
  "Amo tu forma de cuidar mi corazón",
  "Amo tu manera de acompañarme",
  "Amo tu forma de amar sin condiciones",
  "Amo tu sonrisa cuando estás feliz",
  "Amo tu manera de demostrar que te importo",
  "Amo tu forma de compartir",
  "Amo tu paz",
  "Amo tu forma de apoyarme siempre",
  "Amo tu manera de hablarme bonito",
  "Amo tu compromiso emocional",
  "Amo tu forma de respetarme",
  "Amo tu manera de valorarme",
  "Amo tu presencia en mi vida",
  "Amo tu forma de hacerme sentir en casa",
  "Amo tu comprensión sin palabras",
  "Amo tu forma de elegirme",
  "Amo tu cariño sincero",
  "Amo tu manera de cuidarme en silencio",
  "Amo tu esfuerzo por mejorar",
  "Amo tu forma de amar de verdad",
  "Amo tu manera de demostrar amor",
  "Amo tu forma de ser real",
  "Amo tu manera de escucharme",
  "Amo tu forma de acompañarme en todo",
  "Amo tu forma de ser tan tú",
  "Amo tu forma de hacerme sentir amada",
  "Amo tu forma de cuidar lo nuestro",
  "Amo tu manera de dar amor",
  "Amo tu forma de respetar mis sueños",
  "Amo tu forma de elegirme cada día",
  "Amo todo lo que eres",
  "Amo simplemente tú y eso lo AMOOOO",
];

const TOTAL = 100;
const TAU = Math.PI * 2;
const A = TAU / TOTAL;

const canvas = document.getElementById("rueda");
const ctx = canvas.getContext("2d");
const btn = document.getElementById("btn");
const razonEl = document.getElementById("razon");
const nEl = document.getElementById("n");
const tEl = document.getElementById("t");
const centro = document.getElementById("centro");
const aviso = document.getElementById("aviso");

let rot = 0;
let hue = 345;

// Paleta de la ruleta: el tono va de morado-rosa a rosa, coral y durazno y vuelve,
// de forma continua (así el gajo 100 y el 1 combinan y no se nota el corte).
// pos = posición del gajo (0 a 100). Se usa para pintar la rueda y para el fondo.
const hueDe = (pos) => 345 + 45 * Math.sin((pos / TOTAL) * TAU);

function ajustarCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const size = canvas.getBoundingClientRect().width;
  canvas.width = canvas.height = Math.round(size * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  canvas._size = size;
  dibujar();
}

function dibujar() {
  const size = canvas._size;
  const c = size / 2;
  const r = c - 6;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(c, c);
  ctx.rotate(rot);
  for (let i = 0; i < TOTAL; i++) {
    const start = -Math.PI / 2 + i * A;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, start, start + A);
    ctx.closePath();
    const par = i % 2 === 0;
    const h = hueDe(i + 0.5);
    ctx.fillStyle = par
      ? `hsl(${h} 75% 80%)`
      : `hsl(${h} 80% 90%)`;
    ctx.fill();
  }
  // Marcas cada 10 razones para que la ruleta no se vea como una masa uniforme
  for (let i = 0; i < TOTAL; i += 10) {
    const ang = -Math.PI / 2 + i * A;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
    ctx.strokeStyle = `hsl(${hue} 60% 60% / .55)`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.strokeStyle = `hsl(${hue} 60% 55%)`;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();
}

// Bolsa: salen el 1 al 99 mezclados, sin repetir, y el 100 siempre es el último.
// (pop() saca desde el final del arreglo, por eso el 100 va al inicio.)
function crearBolsa() {
  const b = Array.from({ length: TOTAL - 1 }, (_, i) => i + 1);
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  b.unshift(TOTAL);
  return b;
}
let bolsa = crearBolsa();
let terminado = false;
const siguiente = () => bolsa.pop();

function aplicarHue(h) {
  hue = h;
  document.documentElement.style.setProperty("--hue", Math.round(h));
  dibujar();
}

// El fondo cambia poco a poco hacia el color del gajo donde cayó la ruleta.
function cambiarPaleta(n) {
  const destino = hueDe(n - 0.5);
  const origen = hue;
  const t0 = performance.now();
  const dur = 1000;
  (function paso(t) {
    const k = Math.min((t - t0) / dur, 1);
    aplicarHue(origen + (destino - origen) * k);
    if (k < 1) requestAnimationFrame(paso);
  })(t0);
}

function mostrar(n) {
  centro.textContent = n;
  nEl.textContent = "Cosa #" + n;
  tEl.textContent = RAZONES[n - 1] || "Esta cosa todavía no está escrita.";
  razonEl.classList.remove("oculta");
}

const easeOut = (x) => 1 - Math.pow(1 - x, 4);

function girar() {
  if (terminado) {            // ya salió el 100: empezar de nuevo
    bolsa = crearBolsa();
    terminado = false;
    btn.textContent = "Girar";
    aviso.hidden = false;      // vuelve el aviso
  }
  btn.disabled = true;
  razonEl.classList.add("oculta");
  centro.textContent = "♥";
  const n = siguiente();

  // Ángulo para que el centro de la rebanada n quede bajo el puntero (arriba).
  const objetivo = -((n - 0.5) * A);
  const actual = ((rot % TAU) + TAU) % TAU;
  let delta = (((objetivo - actual) % TAU) + TAU) % TAU;
  delta += TAU * (5 + Math.floor(Math.random() * 3)); // 5 a 7 vueltas extra

  const inicio = rot;
  const dur = 5200;
  const t0 = performance.now();
  (function frame(t) {
    const k = Math.min((t - t0) / dur, 1);
    rot = inicio + delta * easeOut(k);
    dibujar();
    if (k < 1) {
      requestAnimationFrame(frame);
    } else {
      cambiarPaleta(n);
      mostrar(n);
      btn.disabled = false;
      if (n === TOTAL) setTimeout(abrirEspecial, 700);   // carta especial
      if (bolsa.length === 0) {   // acaba de salir el 100
        terminado = true;
        aviso.hidden = true;       // ya salió el 100, el aviso sobra
        btn.textContent = "Volver a empezar";
      }
    }
  })(t0);
}

btn.addEventListener("click", girar);
document.querySelector(".rueda-wrap").addEventListener("click", () => { if (!btn.disabled) girar(); });
window.addEventListener("resize", ajustarCanvas);
ajustarCanvas();

// ===== Carta especial para la 100 =====
const especial = document.getElementById("especial");
const chispas = document.getElementById("chispas");
const cartaT = document.getElementById("carta-t");

function chispa(clase, estilo) {
  const el = document.createElement("span");
  el.className = clase;
  el.style.cssText = estilo;
  chispas.appendChild(el);
}

function abrirEspecial() {
  cartaT.textContent = RAZONES[TOTAL - 1];
  chispas.innerHTML = "";
  // Lucecitas que titilan por toda la pantalla
  for (let i = 0; i < 40; i++) {
    const t = 6 + Math.random() * 14;
    chispa("chispa",
      `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${t}px;height:${t}px;` +
      `animation-delay:${Math.random() * 2.5}s;animation-duration:${1.2 + Math.random() * 1.8}s`);
  }
  // Explosión de luz desde el centro
  for (let i = 0; i < 48; i++) {
    const ang = Math.random() * TAU;
    const dist = 120 + Math.random() * 320;
    const t = 8 + Math.random() * 14;
    chispa("chispa rafaga",
      `--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px;width:${t}px;height:${t}px;margin:${-t / 2}px 0 0 ${-t / 2}px`);
  }
  especial.hidden = false;
}

function cerrarEspecial() {
  especial.hidden = true;
  chispas.innerHTML = "";
}

especial.addEventListener("click", cerrarEspecial);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarEspecial(); });