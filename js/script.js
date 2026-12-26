/* =====================================================
   EDIT YOUR COMPANY DETAILS HERE
   ===================================================== */
const COMPANY = {
  whatsapp: '917240425869',   // with country code, digits only, e.g. '91XXXXXXXXXX'
  phone: '+91 78784 25869',      // as you want it shown, e.g. '+91 XXXXX XXXXX'
  email: 'nexoraprojectlabs@gmail.com',      // e.g. 'you@yourdomain.com'
  address: 'Nadi Ka Phatak, Jaipur, Rajasthan'     // e.g. 'Your street, your city'
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const root = document.documentElement;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----- Intro loader ----- */
const hideLoader = () => $('#loader').classList.add('done');
window.addEventListener('load', () => setTimeout(hideLoader, 700));
setTimeout(hideLoader, 2500); // never get stuck on a slow network

/* ----- Contact details ----- */
if (COMPANY.phone) {
  $('#phoneLink').textContent = COMPANY.phone;
  $('#phoneLink').href = 'tel:' + COMPANY.phone.replace(/\s/g, '');
}
if (COMPANY.email) {
  $('#emailLink').textContent = COMPANY.email;
  $('#emailLink').href = 'mailto:' + COMPANY.email;
}
if (COMPANY.address) $('#addressText').textContent = COMPANY.address;
$('#year').textContent = new Date().getFullYear();

/* ----- Light / dark mode ----- */
$('#themeToggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('nexora-theme', next); } catch (e) {}
});

/* ----- Mobile menu ----- */
const header = $('#header');
const burger = $('#burger');
function setMenu(open) {
  header.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.addEventListener('click', () => setMenu(!header.classList.contains('open')));
$$('.menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* ----- Scroll effects ----- */
function onScroll() {
  const max = root.scrollHeight - window.innerHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  header.classList.toggle('scrolled', window.scrollY > 20);
  $('#toTop').classList.toggle('show', window.scrollY > 600);

  let current = '';
  $$('main section[id]').forEach((s) => {
    if (s.getBoundingClientRect().top < 140) current = s.id;
  });
  $$('.menu a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
$('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ----- Reveal on scroll ----- */
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      setTimeout(() => e.target.classList.add('visible'), i * 110);
      observer.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el) => observer.observe(el));
} else {
  $$('.reveal').forEach((el) => el.classList.add('visible'));
}

/* ----- Typing effect ----- */
const words = ['school projects', 'college projects', 'industrial projects'];
if (!calm) {
  let word = 0, length = words[0].length, deleting = true;
  const type = () => {
    length += deleting ? -1 : 1;
    $('#typed').textContent = words[word].slice(0, length);
    let wait = deleting ? 45 : 85;
    if (!deleting && length === words[word].length) { deleting = true; wait = 1700; }
    else if (deleting && length === 0) { deleting = false; word = (word + 1) % words.length; wait = 300; }
    setTimeout(type, wait);
  };
  setTimeout(type, 2400);
}

/* ----- 3D card tilt (mouse only) ----- */
if (!calm && window.matchMedia('(hover: hover)').matches) {
  $$('.tilt').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ----- Circuit-style network behind the hero ----- */
const canvas = $('#network');
const ctx = canvas.getContext('2d');
let dots = [], width = 0, height = 0;

function resize() {
  const ratio = window.devicePixelRatio || 1;
  width = canvas.offsetWidth;
  height = canvas.offsetHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  dots = Array.from({ length: Math.min(70, Math.floor(width / 18)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
  }));
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  dots.forEach((a, i) => {
    if (!calm) {
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;
    }
    ctx.fillStyle = 'rgba(10, 150, 255, .5)';
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
    ctx.fill();
    for (let j = i + 1; j < dots.length; j++) {
      const b = dots[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = `rgba(10, 120, 255, ${(1 - d / 120) * 0.25})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  });
  if (!calm) requestAnimationFrame(draw);
}
window.addEventListener('resize', () => { resize(); if (calm) draw(); });
resize();
draw();

/* ----- Contact form (no server needed) ----- */
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const channel = e.submitter ? e.submitter.value : 'whatsapp';
  const text = `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nProject type: ${data.get('type')}\nDetails: ${data.get('message')}`;
  const note = $('#formNote');

  if (channel === 'email' && COMPANY.email) {
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('New project enquiry')}&body=${encodeURIComponent(text)}`;
    note.textContent = 'Opening your email app. Press send there to reach us.';
  } else if (channel === 'whatsapp' && COMPANY.whatsapp) {
    window.open(`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    note.textContent = 'Opening WhatsApp. Press send there to reach us.';
  } else {
    note.textContent = 'This contact option is not set up yet.';
  }
});
