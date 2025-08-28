// Smooth scroll active link highlighting
const navLinks = Array.from(document.querySelectorAll('header nav a'));
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));

function setActiveLink() {
  const y = window.scrollY + window.innerHeight * 0.35;
  let idx = 0;
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    if (s && s.offsetTop <= y) idx = i;
  }
  navLinks.forEach((a, i) => a.classList.toggle('active', i === idx));
}
setActiveLink();
window.addEventListener('scroll', setActiveLink, { passive: true });

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const siteNav = document.getElementById('site-nav');
if (menuBtn && siteNav) {
  function closeMenu() { siteNav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  // Close on nav click and on escape
  siteNav.addEventListener('click', (e) => { if (e.target.matches('a')) closeMenu(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
}

// Typed text effect with erase and write
const typedEl = document.getElementById('typed');
const roles = [
  'a Developer',
  'into AI',
  'Full‑Stack',
  'UI/UX focused',
  'shipping quality'
];
let roleIndex = 0, charIndex = 0, erasing = false;

function typeLoop() {
  const current = roles[roleIndex];
  if (!erasing) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      erasing = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      erasing = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  const delay = erasing ? 40 : 90;
  setTimeout(typeLoop, delay);
}
if (typedEl) setTimeout(typeLoop, 600);

// Parallax on sections
const parallaxSections = Array.from(document.querySelectorAll('.parallax'));
function parallaxScroll() {
  const top = window.scrollY;
  parallaxSections.forEach(sec => {
    const depth = parseFloat(sec.dataset.depth || '0.2');
    const translate = top * depth * 0.06; // subtle
    sec.style.transform = `translate3d(0, ${translate}px, 0)`;
  });
}
parallaxScroll();
window.addEventListener('scroll', parallaxScroll, { passive: true });

// 3D tilt for cards/projects
function attachTilt(el) {
  const rect = () => el.getBoundingClientRect();
  let raf = 0;
  function onMove(e) {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = rect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const rx = y * -10;
      const ry = x * 12;
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
      el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
    });
  }
  function onLeave() {
    cancelAnimationFrame(raf);
    el.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
  }
  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', onLeave);
}
document.querySelectorAll('.tilt').forEach(attachTilt);

// Reveal animations per-section: slide-in on enter, slide-out on leave
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
    } else {
      e.target.classList.remove('in');
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section').forEach(sec => {
  sec.classList.add('reveal');
  observer.observe(sec);
});

// Lightweight starfield background on canvas
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let stars = [];
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = new Array(120).fill(0).map(() => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    z: Math.random() * 0.4 + 0.6,
    r: Math.random() * 1.2 + 0.2
  }));
}
resize();
window.addEventListener('resize', resize);

function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.fillStyle = '#0b0f14';
  ctx.fillRect(0, 0, innerWidth, innerHeight);
  stars.forEach(s => {
    s.x += 0.06 * s.z; if (s.x > innerWidth + 2) s.x = -2;
    ctx.beginPath();
    ctx.fillStyle = `rgba(180, 220, 255, ${0.3 + 0.7 * s.z})`;
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();

// Skills chips (editable list)
const skills = [
  { name: 'HTML', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><path fill=\'#e34f26\' d=\'M3 3l1.6 18.2L12 21l7.4.2L21 3H3zm13.3 5.6l-.2 2-4.1 1.7h4l-.4 4.3L12 18l-3.8-1.4-.2-2h2l.1 1 1.9.7 2.1-.7.1-1.9H8.8L8.5 8.6H16.3z\'/></svg>' },
  { name: 'CSS', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><path fill=\'#1572B6\' d=\'M3 3l1.6 18.2L12 21l7.4.2L21 3H3zm13 5.9H8.6l.1 1.7h7l-.3 3.3-3.4 1.2-3.5-1.1-.2-1.6H7.7l.3 3.1L12 17l3.9-1.3.5-5.8z\'/></svg>' },
  { name: 'JavaScript', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><path fill=\'#f7df1e\' d=\'M3 3h18v18H3z\'/><path d=\'M12.7 17.3l-1.9 1.1c-.4.2-.7.4-1.2.4-.9 0-1.6-.4-2.1-1l1.5-1.1c.3.5.7.7 1.1.7.6 0 1-.3 1-.9V11h1.7v5.3zm3.1-5.4c.9 0 1.5.3 1.9.7.5.5.8 1.1.8 2v3.9h-1.7v-3.6c0-.7-.3-1.1-1-1.1-.6 0-1 .4-1 .9v3.8h-1.7V12h1.7v.8c.3-.6 1-1 2-1z\' fill=\'#000\'/></svg>' },
  { name: 'Python', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><path fill=\'#3776AB\' d=\'M12 2c2.8 0 5 2.2 5 5v3H7c-1.7 0-3-1.3-3-3 0-2.8 2.2-5 5-5h3z\'/><path fill=\'#FFD43B\' d=\'M12 22c-2.8 0-5-2.2-5-5v-3h10c1.7 0 3 1.3 3 3 0 2.8-2.2 5-5 5h-3z\'/></svg>' },
  { name: 'C', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><circle cx=\'12\' cy=\'12\' r=\'9\' fill=\'#00599C\'/><path fill=\'#fff\' d=\'M16.3 9.3a5 5 0 1 0 0 5.4l-1.6-1a3.2 3.2 0 1 1 0-3.4l1.6-1z\'/></svg>' },
  { name: 'C++', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><circle cx=\'12\' cy=\'12\' r=\'9\' fill=\'#00599C\'/><path fill=\'#fff\' d=\'M9 12a3 3 0 1 1 0-6 5 5 0 1 0 0 12 3 3 0 1 1 0-6z\'/><path fill=\'#fff\' d=\'M14 10h1v1h1v1h-1v1h-1v-1h-1v-1h1zM17 10h1v1h1v1h-1v1h-1v-1h-1v-1h1z\'/></svg>' },
  { name: 'Python libs', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><rect width=\'18\' height=\'10\' x=\'3\' y=\'3\' rx=\'2\' fill=\'#646cff\'/><rect width=\'18\' height=\'10\' x=\'3\' y=\'11\' rx=\'2\' fill=\'#94a3b8\' opacity=\'.5\'/></svg>' },
  { name: 'Node.js', icon: '<svg viewBox=\'0 0 256 272\' width=\'16\' height=\'16\'><path fill=\'#539e43\' d=\'M127.6 0 10 63v146l117.6 63 117.6-63V63z\'/></svg>' },
  { name: 'n8n', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><circle cx=\'6\' cy=\'12\' r=\'3\' fill=\'#ff6b6b\'/><circle cx=\'18\' cy=\'12\' r=\'3\' fill=\'#ff6b6b\'/><path d=\'M9 12h6\' stroke=\'#ff6b6b\' stroke-width=\'2\'/></svg>' },
  { name: 'MongoDB', icon: '<svg viewBox=\'0 0 24 24\' width=\'16\' height=\'16\'><path fill=\'#10aa50\' d=\'M12 2s6 6 6 12-6 8-6 8-6-2-6-8 6-12 6-12z\'/><path fill=\'#b4e0b5\' d=\'M12 4s4.2 5 4.2 10S12 19 12 19V4z\'/></svg>' },
];
const skillsList = document.getElementById('skills-list');
if (skillsList) {
  // duplicate list to create continuous marquee
  const fill = () => skills.map(s => {
    const li = document.createElement('li');
    const chip = document.createElement('div'); chip.className = 'chip';
    const circle = document.createElement('div'); circle.className = 'circle'; circle.innerHTML = s.icon;
    const label = document.createElement('span'); label.className = 'label'; label.textContent = s.name;
    chip.append(circle, label); li.appendChild(chip);
    return li;
  });
  [...fill(), ...fill()].forEach(li => skillsList.appendChild(li));
}

// Contact form: mailto fallback
const form = document.getElementById('contact-form');
const statusLabel = document.getElementById('form-status');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (!name || !email || !message) {
      statusLabel.textContent = 'Please complete all fields.';
      statusLabel.style.color = 'var(--danger)';
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
    window.location.href = `mailto:imran@example.com?subject=${subject}&body=${body}`;
    statusLabel.textContent = 'Opening your email client...';
    statusLabel.style.color = 'var(--muted)';
  });
}

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Static certificates gallery with placeholders (no upload)
const certGallery = document.getElementById('cert-gallery');
if (certGallery) {
  const placeholders = [
    { name: 'Certificate 1', src: 'cert1.jpg' },
    { name: 'Certificate 2', src: 'cert2.jpg' },
    { name: 'Certificate 3', src: 'cert3.jpg' },
    { name: 'Certificate 4', src: 'cert4.jpg' },
    { name: 'Certificate 5', src: 'cert5.jpg' },
    { name: 'Certificate 6', src: 'cert6.jpg' },
    { name: 'Certificate 7', src: 'cert7.jpg' },
    { name: 'Certificate 8', src: 'cert8.jpg' },
    { name: 'Certificate 9', src: 'cert9.jpg' },
    { name: 'Certificate 10', src: 'cert10.jpg' },
    { name: 'Certificate 10', src: 'ert4.jpg' },

  ];
  certGallery.innerHTML = '';
  placeholders.forEach(({ name, src }) => {
    const item = document.createElement('div'); item.className = 'item';
    const img = document.createElement('img'); img.alt = name; img.src = src; item.appendChild(img);
    const span = document.createElement('span'); span.className = 'name'; span.textContent = name; item.appendChild(span);
    certGallery.appendChild(item);
  });
}

// Projects grid (static list with optional remote sync)
const projectsGrid = document.getElementById('projects-grid');
// Projects with localStorage + optional cross-device sync via GitHub Gist
const PROJECTS_KEY = 'imran_projects_v1';
async function loadFromGist() {
  const gistId = localStorage.getItem('gist_id');
  const token = localStorage.getItem('gist_token');
  if (!gistId || !token) return null;
  try {
    const res = await fetch(`https://api.github.com/gists/${gistId}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) return null;
    const data = await res.json();
    const file = data.files?.['projects.json']?.content;
    return file ? JSON.parse(file) : null;
  } catch { return null; }
}
async function saveToGist(projects) {
  const gistId = localStorage.getItem('gist_id');
  const token = localStorage.getItem('gist_token');
  if (!gistId || !token) return false;
  try {
    const body = { files: { 'projects.json': { content: JSON.stringify(projects, null, 2) } } };
    const res = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body)
    });
    return res.ok;
  } catch { return false; }
}
function readProjects() { try { return JSON.parse(localStorage.getItem(PROJECTS_KEY) || '[]'); } catch { return []; } }
function writeProjects(arr) { localStorage.setItem(PROJECTS_KEY, JSON.stringify(arr)); }

function renderProjects(arr) {
  projectsGrid.innerHTML = '';
  arr.forEach(p => {
    const article = document.createElement('article'); article.className = 'project tilt';
    const h4 = document.createElement('h4'); h4.textContent = p.title;
    const d = document.createElement('p'); d.textContent = p.desc;
    const tags = document.createElement('div'); tags.className = 'tags';
    (p.tags || []).forEach(t => { const s = document.createElement('span'); s.textContent = t; tags.appendChild(s); });
    if ((p.tags || []).some(t => /commission/i.test(t))) {
      const badge = document.createElement('span'); badge.className = 'badge'; badge.textContent = 'Commissioned';
      h4.append(' ', badge);
    }
    article.append(h4, d, tags); projectsGrid.appendChild(article); attachTilt(article);
  });
}

if (projectsGrid) {
  // Initial load from localStorage; seed defaults if empty
  let projects = readProjects();
  // Migration: ensure Jersey project is marked as Commissioned
  try {
    const jersey = projects.find(p => /jersey/i.test(p.title || ''));
    if (jersey && !((jersey.tags || []).some(t => /commission/i.test(t)))) {
      jersey.tags = ['Commissioned', ...((jersey.tags) || [])];
      writeProjects(projects);
    }
  } catch {}
  if (!projects.length) {
    projects = [
      { title: 'Jersey E‑commerce (Full‑stack)', desc: 'End‑to‑end shop with cart, auth, orders.', tags: ['Commissioned', 'Full‑stack', 'E‑commerce', 'Node', 'MongoDB'] },
      { title: 'Python Café POS (GUI)', desc: 'Select meals with price × qty and receipt.', tags: ['Python', 'Tkinter', 'POS'] },
      { title: 'Hand‑Gesture Mouse', desc: 'Control cursor using OpenCV hand tracking.', tags: ['Python', 'OpenCV'] },
      { title: 'Voice Assistant', desc: 'Voice commands for search, notes, reminders.', tags: ['Python', 'AI'] },
      { title: 'Headline Generator', desc: 'LLM‑powered catchy headline generator.', tags: ['AI', 'Python'] },
      { title: 'Movie Frontend', desc: 'Responsive UI for movie discovery and details.', tags: ['Frontend', 'HTML', 'CSS', 'JS'] },
      { title: 'Student Attendance', desc: 'Web dashboard to manage attendance.', tags: ['Web', 'CRUD'] },
      { title: 'Currency Converter', desc: 'Live FX conversion with clean UI.', tags: ['Python', 'HTML', 'CSS', 'JS'] },
      { title: 'QR Info Generator', desc: 'Fill a form and get a QR of your data.', tags: ['Python', 'GUI', 'QR'] },
      { title: 'Food Delivery UI', desc: 'Cart and payment flow (frontend only).', tags: ['Frontend', 'Cart'] },
      { title: 'Jewelry Website', desc: 'Commerce site with admin (client work).', tags: ['Commissioned', 'Full‑stack'] },
      { title: 'Bakery Website', desc: 'Bakery storefront with content management.', tags: ['Commissioned', 'Full‑stack'] },
      { title: 'Cake Shop', desc: 'Custom cake orders and gallery.', tags: ['Commissioned', 'Full‑stack'] }
    ];
    writeProjects(projects);
  }
  renderProjects(projects);
  loadFromGist().then(remote => {
    if (remote && JSON.stringify(remote) !== JSON.stringify(projects)) {
      projects = remote; writeProjects(projects); renderProjects(projects);
    }
  });
}


