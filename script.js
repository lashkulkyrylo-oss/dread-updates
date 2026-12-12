// Header shadow on scroll
const header = document.getElementById('header');
addEventListener('scroll', () => {
  header.classList.toggle('scrolled', scrollY > 12);
}, { passive: true });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Copy SHA-256
const SHA = '16B585C897130120435235A1F70399E9C88DF16659F12AD3A2DFB24479A7CC37';
const toast = document.getElementById('toast');
let toastTimer;
function copySha() {
  const done = () => {
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(SHA).then(done).catch(done);
  } else {
    const ta = document.createElement('textarea');
    ta.value = SHA;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
    done();
  }
}
document.getElementById('shaCopy')?.addEventListener('click', copySha);
document.getElementById('shaCopy2')?.addEventListener('click', copySha);

// Year
document.getElementById('year').textContent = new Date().getFullYear();
