// كتابة متحركة
const words = ["مطورة واجهات أمامية", "مصممة تجارب جميلة", "بحب التفاصيل ✨"];
let wi = 0, ci = 0;
const typingEl = document.getElementById("typing");
function typeEffect() {
  if (!typingEl) return;
  const cur = words[wi];
  typingEl.textContent = cur.slice(0, ci);
  ci++;
  if (ci > cur.length) setTimeout(() => { ci = 0; wi = (wi + 1) % words.length; }, 1500);
  setTimeout(typeEffect, 80);
}
typeEffect();

// فلترة + بحث
function filterProjects(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'block' : 'none';
  });
}
function searchProjects() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  document.querySelectorAll('.project-card').forEach(card => {
    const name = card.dataset.name.toLowerCase() + card.textContent.toLowerCase();
    card.style.display = name.includes(q) ? 'block' : 'none';
  });
}

// عداد متحرك
const counters = document.querySelectorAll('.counter');
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target, target = +el.dataset.target;
      let n = 0;
      const timer = setInterval(() => { n++; el.textContent = n; if (n >= target) clearInterval(timer); }, 30);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// ظهور الأقسام
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; } });
}, { threshold: 0.1 });
document.querySelectorAll('section').forEach(s => { s.style.opacity = '0'; s.style.transform = 'translateY(30px)'; s.style.transition = 'all .8s ease'; obs.observe(s); });

// وضع ليلي
const darkBtn = document.getElementById("darkBtn");
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// لغة عربي / انجليزي
let isEn = false;
document.getElementById("langBtn").addEventListener("click", () => {
  isEn = !isEn;
  document.documentElement.lang = isEn ? "en" : "ar";
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  document.getElementById("langBtn").textContent = isEn ? "AR" : "EN";
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = isEn ? el.dataset.en : el.dataset.ar;
  });
});

// مودال المشاريع
function openModal(title, desc, link) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDesc").textContent = desc;
  document.getElementById("modalLink").href = link;
  document.getElementById("modal").style.display = "flex";
}
function closeModal() { document.getElementById("modal").style.display = "none"; }

// ارسال واتساب
function sendWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById("cName").value;
  const msg = document.getElementById("cMsg").value;
  const text = encodeURIComponent("أهلاً دانا، أنا " + name + "، " + msg);
  window.open("https://wa.me/970595220831?text=" + text, "_blank");
}

// زر فوق + سنة
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => { topBtn.style.display = window.scrollY > 400 ? "block" : "none"; });
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();