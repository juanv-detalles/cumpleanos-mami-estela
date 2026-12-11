const $ = s => document.querySelector(s);

// Estrellas del fondo
const sky = $('#sky');
for (let i = 0; i < 110; i++) {
  const d = document.createElement('i');
  d.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + Math.random() * 100 + '%;--s:' + (Math.random() * 2.2 + .8) + 'px;animation-delay:' + Math.random() * 5 + 's;animation-duration:' + (2 + Math.random() * 4) + 's';
  sky.appendChild(d);
}

// Mostrar una sección y bajar hasta ella
const go = id => {
  const e = $(id);
  e.hidden = false;
  setTimeout(() => e.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
};

const v = $('#v');
const bgm = $('#bgm');
let opened = false;

// 1) Abrir el sobre
function openEnv() {
  if (opened) return;
  opened = true;
  // desbloquea la música en iPhone
  bgm.muted = true;
  bgm.play().then(() => { bgm.pause(); bgm.muted = false; }).catch(() => {});
  $('#env').classList.add('open');
  setTimeout(() => { $('#cover').classList.add('out'); }, 1100);
  setTimeout(() => { $('#cover').hidden = true; go('#vid'); v.play().catch(() => {}); }, 2000);
}
$('#env').onclick = openEnv;
$('#openBtn').onclick = openEnv;

// 2) Del video a la carta (solo cuando toquen el botón)
let letterOn = false;
function toLetter() {
  if (letterOn) return;
  letterOn = true;
  v.pause();
  music();
  go('#letter');
  setTimeout(typeLetter, 900);
}
v.addEventListener('ended', () => {
  const b = $('#skip');
  b.className = '';
  b.textContent = 'Continuar a la carta ✉️';
});
$('#skip').onclick = toLetter;
$('#toStars').onclick = () => { $('#toStars').hidden = true; starsStep(); };
$('#toCandle').onclick = () => { $('#toCandle').hidden = true; go('#candle'); };

// 3) La carta que se escribe sola (cambia aquí el texto)
const TXT = "Mis amados hijos:\n\nHoy cumplo un añito más, y aunque ya no estoy a su lado como antes, no hay un solo día en que no los lleve en el corazón. Desde aquí los miro, los cuido y celebro con ustedes cada alegría.\n\nGracias por seguir unidos, por acordarse de mí con tanto cariño y por seguir haciendo familia. Eso es lo que más feliz me hace.\n\nCuando extrañen mi voz, miren al cielo: ahí estoy, con su papá, bailando juntos otra vez.\n\nEl amor no se acaba. Los quiero mucho.\n\n";
let done = false, timer;

function typeLetter() {
  const p = $('#paper');
  let i = 0;
  timer = setInterval(() => {
    p.textContent = TXT.slice(0, ++i);
    if (i >= TXT.length) finish();
  }, 32);
  p.onclick = () => {
    if (!done) { clearInterval(timer); p.textContent = TXT; finish(); }
  };
}

function finish() {
  if (done) return;
  done = true;
  clearInterval(timer);
  const p = $('#paper');
  const s = document.createElement('div');
  s.className = 'sign';
  s.textContent = 'Con todo mi amor, mami Estela 🤍';
  p.appendChild(s);
  setTimeout(() => s.style.opacity = 1, 100);
  $('#tap').hidden = true;
  setTimeout(() => { $('#toStars').hidden = false; }, 2500);
}

// 4) Las estrellas con los nombres (cambia aquí los nombres)
function starsStep() {
  if (window.sOn) return;
  window.sOn = true;
  go('#stars');
  const N = ['Nancy', 'José', 'Haydee', 'Danny', 'Jhon', 'Jorge', 'Cinthya', 'Henry', 'Katty', 'Smith'];
  const box = $('#names');
  N.forEach((n, k) => {
    const d = document.createElement('div');
    d.className = 'nm';
    d.textContent = n;
    d.style.marginTop = (k % 3) * 10 + 'px';
    box.appendChild(d);
    setTimeout(() => d.classList.add('on'), 1200 + k * 600);
  });
  setTimeout(() => { $('#toCandle').hidden = false; }, 1200 + N.length * 600 + 2500);
}

// 5) La velita
$('#cake').onclick = function () {
  if (this.classList.contains('lit')) return;
  this.classList.add('lit');
  setTimeout(() => { go('#end'); party(); }, 3200);
};

// 6) Globos y palomas subiendo
function party() {
  const E = ['🎈', '🕊️', '✨', '🌸', '🎈', '💛'];
  let n = 0;
  const t = setInterval(() => {
    const f = document.createElement('div');
    f.className = 'fly';
    f.textContent = E[Math.floor(Math.random() * E.length)];
    f.style.left = Math.random() * 94 + '%';
    f.style.animationDuration = (5 + Math.random() * 5) + 's';
    f.style.fontSize = (1.6 + Math.random() * 1.6) + 'rem';
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 11000);
    if (++n > 70) clearInterval(t);
  }, 260);
}

// Volver a ver el video
$('#again').onclick = () => {
  bgm.pause();
  $('#mute').hidden = true;
  v.currentTime = 0;
  $('#vid').scrollIntoView({ behavior: 'smooth' });
  v.play().catch(() => {});
};

// Música de fondo con subida suave de volumen
let fade;
function music() {
  bgm.volume = 0;
  bgm.play().then(() => {
    $('#mute').hidden = false;
    $('#mute').textContent = '🔊';
    clearInterval(fade);
    fade = setInterval(() => {
      bgm.volume = Math.min(.35, bgm.volume + .02);
      if (bgm.volume >= .35) clearInterval(fade);
    }, 200);
  }).catch(() => {});
}
$('#mute').onclick = () => {
  if (bgm.paused) { bgm.play(); $('#mute').textContent = '🔊'; }
  else { bgm.pause(); $('#mute').textContent = '🔇'; }
};