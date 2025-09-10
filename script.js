const svg = document.getElementById('stage');
let drawing = false;
let path = null;

svg.addEventListener('mousedown', e => {
  drawing = true;
  const {x, y} = pos(e);
  path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', `M ${x} ${y}`);
  path.setAttribute('stroke', '#2f6fcd');
  path.setAttribute('stroke-width', '3');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
});

svg.addEventListener('mousemove', e => {
  if (!drawing) return;
  const {x, y} = pos(e);
  path.setAttribute('d', path.getAttribute('d') + ` L ${x} ${y}`);
});

['mouseup','mouseleave'].forEach(evt =>
  svg.addEventListener(evt, () => drawing = false)
);

function pos(e) {
  const r = svg.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}

