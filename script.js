// ===== Loader =====
document.body.classList.add("loading");
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
    document.body.classList.remove("loading");
  }, 600);
});

// ===== Typing effect =====
const words = ["web apps.", "mobile apps.", "billing software.", "real-time systems.", "your next product."];
const typedEl = document.getElementById("typed");
let wi = 0, ci = 0, deleting = false;
function typeLoop() {
  const word = words[wi];
  typedEl.textContent = word.slice(0, ci);
  if (!deleting && ci < word.length) { ci++; setTimeout(typeLoop, 85); }
  else if (!deleting && ci === word.length) { deleting = true; setTimeout(typeLoop, 1600); }
  else if (deleting && ci > 0) { ci--; setTimeout(typeLoop, 40); }
  else { deleting = false; wi = (wi + 1) % words.length; setTimeout(typeLoop, 300); }
}
typeLoop();

// ===== Navbar: scroll state, progress, active link =====
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const sections = [...document.querySelectorAll("section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 30);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

  let current = "";
  sections.forEach((s) => { if (y >= s.offsetTop - 140) current = s.id; });
  navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Mobile menu =====
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navAnchors.forEach((a) => a.addEventListener("click", () => {
  burger.classList.remove("open");
  navLinks.classList.remove("open");
}));

// ===== Reveal on scroll (with stagger) =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    const idx = Math.max(0, siblings.indexOf(el));
    el.style.transitionDelay = Math.min(idx * 80, 400) + "ms";
    el.classList.add("in");
    revealObs.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

// ===== Animated counters =====
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const to = +el.dataset.to;
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll(".count").forEach((el) => countObs.observe(el));

// ===== Cursor glow =====
const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
}, { passive: true });

// ===== 3D tilt on hero photo =====
const tilt = document.querySelector(".tilt");
if (tilt && window.matchMedia("(hover: hover)").matches) {
  const ring = tilt.parentElement;
  ring.addEventListener("mousemove", (e) => {
    const r = ring.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  ring.addEventListener("mouseleave", () => { tilt.style.transform = ""; });
}

// ===== Contact form → WhatsApp / Email =====
const form = document.getElementById("contactForm");
let via = "whatsapp";
form.querySelectorAll("button[type=submit]").forEach((b) =>
  b.addEventListener("click", () => { via = b.dataset.via; })
);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const text =
    `Hi Amaan,\n\nName: ${d.get("name")}\nContact: ${d.get("reach")}\nInterested in: ${d.get("type")}\n\n${d.get("message")}`;
  if (via === "email") {
    const subject = `Portfolio enquiry: ${d.get("type")}`;
    window.location.href =
      `mailto:amaan.web.developer.8791@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  } else {
    window.open(`https://wa.me/918791601241?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
