 const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const progressBars = document.querySelectorAll('.progress');
window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    progressBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        if (barTop < windowHeight - 50) {
            bar.style.width = bar.classList.contains('html') ? '90%' :
                              bar.classList.contains('css') ? '85%' : '70%';
        }
    });
});

gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
});

gsap.from('.home-content h1', { opacity: 0, y: -50, duration: 1, delay: 0.2 });
gsap.from('.home-content p', { opacity: 0, y: 50, duration: 1, delay: 0.4 });
gsap.from('.home-content .btn', { opacity: 0, y: 50, duration: 1, delay: 0.6 });

const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '01abcdefghijklmnopqrstuvwxyz';
const fontSize = 18;
const cols = Math.floor(canvas.width / fontSize);
const rain = [];
for (let x = 0; x < cols; x++) rain[x] = 1;

function drawMatrix() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#0F0';
  ctx.font = fontSize + 'px monospace';
  for (let i = 0; i < rain.length; i++) {
    const text = chars.charAt(Math.floor(Math.random() * chars.length));
    ctx.fillText(text, i * fontSize, rain[i] * fontSize);
    if (rain[i] * fontSize > canvas.height && Math.random() > 0.975) rain[i] = 0;
    rain[i]++;
  }
}
setInterval(drawMatrix, 33);

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
