const companions = [
  { id: 'kitty', name: 'Hello Kitty', color: '#ff7da8', scene: '#f6d7ef' },
  { id: 'kuromi', name: 'Куроми', color: '#b597e8', scene: '#e4d7fb' },
  { id: 'keroppi', name: 'Кероппи', color: '#9cd161', scene: '#e0edc0' },
  { id: 'chick', name: 'Цыплёнок', color: '#ffca54', scene: '#ffedb5' },
  { id: 'cinnamoroll', name: 'Синнаморолл', color: '#70c2f7', scene: '#d3ebff' }
];

function draw(canvas, { id, color }) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(canvas.width / 100, canvas.height / 100);
  const ink = '#301e39', cream = '#fffaf0', blush = '#ffa1bf';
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
      path([[18, 49], [18, 17], [43, 32]], cream);
      path([[57, 32], [83, 16], [83, 54]], cream);
      oval(13, 30, 75, 58, cream, true);
      oval(28, 57, 8, 12, ink); oval(64, 57, 8, 12, ink);
      oval(44, 66, 12, 8, '#ffd34f', true);
      path([[7, 58], [20, 62]]); path([[8, 74], [21, 72]]);
      path([[81, 62], [94, 58]]); path([[80, 72], [93, 75]]);
      oval(59, 21, 21, 22, color, true); oval(78, 20, 17, 22, color, true);
      oval(73, 26, 12, 12, color, true);
      break;
    case 'kuromi': {
      const hood = '#433057';
      path([[20, 52], [8, 14], [43, 33]], hood);
      path([[57, 33], [92, 14], [80, 52]], hood);
      oval(8, 31, 84, 57, hood, true);
      oval(2, 8, 12, 12, color, true); oval(86, 8, 12, 12, color, true);
      oval(20, 48, 60, 33, cream, true);
      oval(43, 35, 14, 14, blush); oval(46, 44, 8, 7, blush);
      oval(46, 39, 3, 4, ink); oval(51, 39, 3, 4, ink);
      path([[32, 60], [40, 64]]); path([[60, 64], [68, 60]]);
      oval(47, 69, 6, 4, blush);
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
      oval(11, 24, 78, 62, color, true);
      path([[43, 28], [43, 16], [51, 24], [58, 15], [60, 27]]);
      oval(28, 48, 8, 12, ink); oval(64, 48, 8, 12, ink);
      oval(21, 62, 12, 8, blush); oval(67, 62, 12, 8, blush);
      oval(41, 58, 18, 12, '#ff962e', true);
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

function choose(companion) {
  draw(portrait, companion);
  draw(badge, companion);
  name.textContent = companion.name;
  scene.style.setProperty('--scene', companion.scene);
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
  button.addEventListener('click', () => choose(companion));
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
