const companions = [
  { id: 'yoko', name: 'Йоко', scene: '#aeb0b6' },
  { id: 'kitty', name: 'Hello Kitty', color: '#ff7da8', scene: '#f6d7ef' },
  { id: 'kuromi', name: 'Куроми', color: '#b597e8', scene: '#e4d7fb' },
  { id: 'keroppi', name: 'Кероппи', color: '#9cd161', scene: '#e0edc0' },
  { id: 'chick', name: 'Цыплёнок', color: '#ffca54', scene: '#ffedb5' },
  { id: 'cinnamoroll', name: 'Синнаморолл', color: '#70c2f7', scene: '#d3ebff' }
];
const yokoArt = new Image();
yokoArt.src = 'yoko.png?v=1.2.1';

function draw(canvas, { id, color }) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (id === 'yoko') {
    if (yokoArt.complete && yokoArt.naturalWidth) {
      ctx.drawImage(yokoArt, 0, 0, canvas.width, canvas.height);
    }
    return;
  }
  ctx.save();
  ctx.scale(canvas.width / 100, canvas.height / 100);
  const ink = '#452e45', cream = '#fffaf0', blush = '#ffa1bf';
  ctx.lineWidth = 2.8;
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.strokeStyle = ink;

  function oval(x, y, w, h, fill, outline = false) {
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (outline) ctx.stroke();
  }

  function path(points, fill) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.stroke();
  }

  switch (id) {
    case 'kitty':
      ctx.beginPath();
      ctx.moveTo(16, 48);
      ctx.bezierCurveTo(12, 38, 13, 24, 19, 22);
      ctx.bezierCurveTo(24, 20, 31, 25, 38, 32);
      ctx.quadraticCurveTo(50, 29, 62, 32);
      ctx.bezierCurveTo(69, 25, 76, 20, 81, 22);
      ctx.bezierCurveTo(87, 24, 88, 38, 84, 48);
      ctx.bezierCurveTo(103, 76, 76, 87, 50, 87);
      ctx.bezierCurveTo(24, 87, -3, 76, 16, 48);
      ctx.closePath();
      ctx.fillStyle = cream;
      ctx.fill();
      ctx.stroke();
      oval(29, 57, 7, 10, ink); oval(64, 57, 7, 10, ink);
      oval(45, 65, 10, 7, '#ffd34f', true);
      oval(22, 68, 11, 6, '#ffc5d6'); oval(67, 68, 11, 6, '#ffc5d6');
      ctx.lineWidth = 2.3;
      path([[7, 61], [17, 63]]); path([[8, 73], [18, 71]]);
      path([[83, 63], [93, 61]]); path([[82, 71], [92, 73]]);
      ctx.lineWidth = 2.8;
      oval(55, 17, 21, 22, color, true); oval(74, 17, 21, 22, color, true);
      oval(69, 22, 12, 12, color, true);
      break;
    case 'kuromi': {
      const hood = '#433057';
      ctx.strokeStyle = hood;
      ctx.lineWidth = 20;
      path([[26, 42], [15, 17]]); path([[74, 42], [85, 17]]);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.8;
      oval(8, 31, 84, 57, hood, true);
      oval(2, 8, 12, 12, color, true); oval(86, 8, 12, 12, color, true);
      oval(20, 48, 60, 33, cream, true);
      oval(43, 35, 14, 14, blush); oval(46, 44, 8, 7, blush);
      oval(46, 39, 3, 4, ink); oval(51, 39, 3, 4, ink);
      oval(33, 57, 7, 9, ink); oval(60, 57, 7, 9, ink);
      oval(29, 68, 10, 5, '#ffc5d6'); oval(61, 68, 10, 5, '#ffc5d6');
      path([[46, 67], [50, 70], [54, 67]]);
      break;
    }
    case 'keroppi':
      oval(9, 38, 82, 50, color, true);
      oval(13, 17, 38, 44, cream, true); oval(49, 17, 38, 44, cream, true);
      oval(29, 34, 10, 14, ink); oval(61, 34, 10, 14, ink);
      oval(20, 64, 13, 9, blush); oval(67, 64, 13, 9, blush);
      path([[42, 65], [50, 74], [58, 65]]);
      break;
    case 'chick':
      oval(40, 13, 13, 26, color, true); oval(50, 16, 13, 23, color, true);
      oval(14, 26, 72, 63, color, true);
      oval(31, 51, 8, 10, ink); oval(61, 51, 8, 10, ink);
      oval(34, 52, 2.8, 3.5, '#fff'); oval(64, 52, 2.8, 3.5, '#fff');
      oval(23, 63, 12, 7, blush); oval(65, 63, 12, 7, blush);
      oval(44, 59, 12, 8, '#ff962e', true);
      break;
    case 'cinnamoroll': {
      const blue = '#2d6baa';
      oval(2, 37, 34, 29, cream, true); oval(64, 37, 34, 29, cream, true);
      oval(17, 25, 66, 57, cream, true);
      oval(12, 49, 12, 8, '#b0ddfc'); oval(76, 49, 12, 8, '#b0ddfc');
      oval(31, 48, 8, 13, blue); oval(61, 48, 8, 13, blue);
      oval(26, 62, 12, 7, blush); oval(62, 62, 12, 7, blush);
      ctx.strokeStyle = blue;
      path([[43, 62], [47, 67], [50, 63], [53, 67], [57, 62]]);
      break;
    }
  }
  ctx.restore();
}

const choices = document.querySelector('#choices');
const portrait = document.querySelector('#portrait');
const badge = document.querySelector('#island-face');
const name = document.querySelector('#companion-name');
const scene = document.querySelector('.scene');
const island = document.querySelector('.island');
let selected = companions[0];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let portraitMotion;

function play() {
  portraitMotion?.cancel();
  const frames = reduceMotion.matches
    ? [{ opacity: 1 }, { opacity: 0.65 }, { opacity: 1 }]
    : [
        { transform: 'translateY(0) rotate(0) scale(1)' },
        { transform: 'translateY(4px) rotate(0) scale(1.05, .94)', offset: 0.18 },
        { transform: 'translateY(-13px) rotate(-8deg) scale(1)', offset: 0.46 },
        { transform: 'translateY(0) rotate(5deg) scale(1)', offset: 0.76 },
        { transform: 'translateY(0) rotate(0) scale(1)' }
      ];
  portraitMotion = portrait.animate(frames, { duration: 540, easing: 'ease-in-out' });
}

document.querySelector('.portrait-button').addEventListener('click', play);

function choose(companion) {
  selected = companion;
  draw(portrait, companion);
  draw(badge, companion);
  name.textContent = companion.name;
  scene.style.setProperty('--scene', companion.scene);
  scene.dataset.companion = companion.id;
  for (const button of choices.children) {
    button.setAttribute('aria-pressed', String(button.dataset.id === companion.id));
  }
}

for (const companion of companions) {
  const button = document.createElement('button');
  const icon = document.createElement('canvas');
  button.type = 'button';
  button.dataset.id = companion.id;
  button.title = companion.name;
  button.setAttribute('aria-label', companion.name);
  icon.width = icon.height = 100;
  icon.setAttribute('aria-hidden', 'true');
  draw(icon, companion);
  button.append(icon);
  button.addEventListener('click', () => {
    choose(companion);
    play();
  });
  choices.append(button);
}

const sideButtons = document.querySelectorAll('.side button');
for (const button of sideButtons) {
  button.addEventListener('click', () => {
    island.dataset.side = button.dataset.side;
    for (const side of sideButtons) side.setAttribute('aria-pressed', String(side === button));
  });
}

choose(companions[0]);
yokoArt.addEventListener('load', () => {
  draw(choices.querySelector('[data-id="yoko"] canvas'), companions[0]);
  if (selected.id === 'yoko') choose(selected);
});
