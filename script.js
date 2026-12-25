const clamp01 = (v) => Math.max(0, Math.min(1, v));

const sections = [...document.querySelectorAll('.effect-section')];
const dotsContainer = document.getElementById('sectionDots');
const dotLinks = sections.map((sec) => {
  const a = document.createElement('a');
  a.href = `#${sec.id}`;
  a.title = sec.dataset.title || sec.id;
  dotsContainer.appendChild(a);
  return a;
});

const scatterOffsets = [
  [-180, -120, -24], [24, -180, 18], [190, -110, 26],
  [-190, 130, -18], [0, 180, -12], [180, 140, 24],
];
document.querySelectorAll('.scatter-grid .sc-item').forEach((el, i) => {
  const [dx, dy, rot] = scatterOffsets[i % scatterOffsets.length];
  el.style.setProperty('--dx', `${dx}px`);
  el.style.setProperty('--dy', `${dy}px`);
  el.style.setProperty('--rot', `${rot}deg`);
});

let lastScrollY = window.scrollY;
let velocity = 0;

function updateScrollEffects() {
  const y = window.scrollY;
  velocity = velocity * 0.82 + ((y - lastScrollY) / 40) * 0.18;
  lastScrollY = y;

  const vh = window.innerHeight;
  let activeIdx = 0;

  sections.forEach((sec, idx) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= vh * 0.45) activeIdx = idx;

    const total = Math.max(1, rect.height - vh);
    const p = clamp01(-rect.top / total);
    sec.style.setProperty('--p', p.toFixed(4));
    sec.querySelectorAll('[data-scroll]').forEach((child) => {
      child.style.setProperty('--p', p.toFixed(4));
    });
  });

  dotLinks.forEach((a, i) => a.classList.toggle('active', i === activeIdx));

  const skewEl = document.querySelector('[data-scroll="skew"]');
  if (skewEl) skewEl.style.setProperty('--vel', Math.max(-1, Math.min(1, velocity)).toFixed(3));

  const phoneSec = document.getElementById('effect-11');
  const phoneScreen = document.getElementById('phoneScreen');
  if (phoneSec && phoneScreen) {
    const r = phoneSec.getBoundingClientRect();
    const p = clamp01(-r.top / Math.max(1, r.height - vh));
    phoneScreen.textContent = String(Math.min(3, Math.floor(p * 3) + 1));
  }

  const cubeSec = document.getElementById('effect-17');
  const cube = document.getElementById('scrubCube');
  const counter = document.getElementById('frameCounter');
  if (cubeSec && cube && counter) {
    const r = cubeSec.getBoundingClientRect();
    const p = clamp01(-r.top / Math.max(1, r.height - vh));
    const frame = Math.max(1, Math.min(120, Math.round(p * 119) + 1));
    cube.style.transform = `rotateX(${(-20 + p * 360).toFixed(1)}deg) rotateY(${(p * 360).toFixed(1)}deg)`;
    counter.textContent = `frame ${frame} / 120`;
  }

  requestAnimationFrame(updateScrollEffects);
}

requestAnimationFrame(updateScrollEffects);