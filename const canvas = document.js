const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
let stars = [];

// إعداد الكانفاس والنجوم
function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    for(let i=0; i<150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5,
            speed: Math.random() * 0.4
        });
    }
}

// رسم وتحريك النجوم
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff88';
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI*2);
        ctx.fill();
        star.y -= star.speed;
        if(star.y < 0) star.y = canvas.height;
    });
    requestAnimationFrame(animate);
}

// تأثير الـ Parallax للموس
document.addEventListener('mousemove', (e) => {
    const card = document.getElementById('card');
    const x = (window.innerWidth / 2 - e.pageX) / 35;
    const y = (window.innerHeight / 2 - e.pageY) / 35;
    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

function launch() {
    alert("🚀 جاري تحميل بيانات المشروع... بالتوفيق لفريق CSE!");
}

window.addEventListener('resize', init);
init();
animate();