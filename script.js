// ✏️ Optional: put the birthday person's name here, e.g. "Rahim"
const NAME = "";

const emojis = ['🎉','🎈','🎂','🎁','🎊','✨','💖','🥳'];
const container = document.getElementById('heartsContainer');

for (let i = 0; i < 20; i++) spawnParticle(true);

function spawnParticle(bg) {
  const p = document.createElement('div');
  p.className = 'heart-particle';
  p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  p.style.left = Math.random() * 100 + 'vw';
  p.style.top = '100vh';
  p.style.fontSize = (bg ? 14 + Math.random() * 14 : 20 + Math.random() * 18) + 'px';
  const dur = bg ? 6 + Math.random() * 8 : 2 + Math.random() * 3;
  p.style.animationDuration = dur + 's';
  p.style.animationDelay = (bg ? Math.random() * dur : 0) + 's';
  container.appendChild(p);
  if (!bg) setTimeout(() => p.remove(), (dur + 1) * 1000);
}

const noBtn = document.getElementById('noBtn');
const msgs = [
  "Come on, it's your birthday 🥳",
  "Are you sure? 🥺",
  "The cake is waiting for you 🎂",
  "The cat is crying... 😿",
  "That's so funny haha. Now say yes 😏",
  "Stop running away 😤",
  "You can't escape your own birthday 😈",
  "There's a gift inside, just saying 🎁",
  "Bro just say yes 💀",
  "The button is tired of running 😩",
  "You're so stubborn omg 😭",
  "Please? Pretty please? 🥺🥺",
  "SAY. YES. NOW. 👀",
  "I'm not giving up 💪",
  "Last chance!! 🙈",
  "Okay fine... just kidding, SAY YES! 💗"
];
let noClicks = 0;

function initNoBtn() {
  const bh = noBtn.offsetHeight;
  noBtn.style.left = (window.innerWidth / 2 + 90) + 'px';
  noBtn.style.top  = (window.innerHeight / 2 + 20 - bh / 2) + 'px';
}

function moveNoBtn() {
  const bw = noBtn.offsetWidth;
  const bh = noBtn.offsetHeight;
  const pad = 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const curL = parseFloat(noBtn.style.left) || 0;
  const curT = parseFloat(noBtn.style.top)  || 0;
  let nx, ny;
  do {
    nx = pad + Math.random() * (vw - bw - pad * 2);
    ny = pad + Math.random() * (vh - bh - pad * 2);
  } while (Math.abs(nx - curL) < 80 && Math.abs(ny - curT) < 80);
  noBtn.style.left = nx + 'px';
  noBtn.style.top  = ny + 'px';

  noClicks++;
  document.getElementById('subtext').textContent = msgs[noClicks % msgs.length];
}

noBtn.addEventListener('mouseover', moveNoBtn);
noBtn.addEventListener('touchstart', e => { e.preventDefault(); moveNoBtn(); }, { passive: false });

window.addEventListener('load', initNoBtn);
window.addEventListener('resize', initNoBtn);

function sayYes() {
  document.getElementById('questionScreen').classList.add('hidden');
  document.getElementById('yesScreen').classList.add('active');
  noBtn.style.display = 'none';

  if (NAME.trim()) {
    document.getElementById('yesMsg').textContent = `Happy Birthday, ${NAME.trim()}!! 🎉`;
  }

  for (let i = 0; i < 45; i++) setTimeout(() => spawnParticle(false), i * 70);
}