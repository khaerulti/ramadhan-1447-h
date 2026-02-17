const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

/* PARTIKEL CAHAYA */
const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    baseR: Math.random() * 1.4 + 0.9,
    r: 1,
    angle: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.002 + 0.001,
    drift: Math.random() * 0.25 + 0.05,
    pulse: Math.random() * Math.PI * 2
}));

function drawLightParticle(p){
    const glowRadius = p.r * 18;

    const gradient = ctx.createRadialGradient(
        p.x, p.y, 0,
        p.x, p.y, glowRadius
    );

    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.2, "rgba(255,240,170,0.95)");
    gradient.addColorStop(0.55, "rgba(255,200,90,0.6)");
    gradient.addColorStop(1, "rgba(255,200,90,0)");

    ctx.beginPath();
    ctx.fillStyle = gradient;
    ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();
}

function animate(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        /* GERAK MELINGKAR 360° */
        p.angle += p.speed;
        p.x += Math.cos(p.angle) * p.drift;
        p.y += Math.sin(p.angle) * p.drift;

        /* NAIK KE ATAS (EFEK NUR) */
        p.y -= 0.12;

        /* NAPAS CAHAYA */
        p.pulse += 0.03;
        p.r = p.baseR + Math.sin(p.pulse) * 0.6;

        /* RESET HALUS DARI BAWAH */
        if (p.y < -50) {
            p.y = canvas.height + 50;
            p.x = Math.random() * canvas.width;
        }

        drawLightParticle(p);
    });

    requestAnimationFrame(animate);
}

animate();




const audio = document.getElementById("bgAudio");
const playPauseBtn = document.getElementById("playPauseBtn");
const alertBox = document.getElementById("welcomeAlert");

// PILIH LAGU SIANG / MALAM
const hour = new Date().getHours();

if (hour >= 6 && hour < 18) {
audio.src = "Ramadan - Maher Zain  Lirik Versi Indonesia - KN_Lirycs.mp3";   // ganti dengan lagu siang
} else {
audio.src = "Ramadan_versi arab (lirik arab & terjemahan) ~Maher Zain - Al haniyyah.mp3";   // ganti dengan lagu malam
}

// START AUDIO SETELAH KLIK MASUK
function startAudio() {
alertBox.style.display = "none";
audio.play();
}

// PLAY / PAUSE
playPauseBtn.addEventListener("click", () => {
if (audio.paused) {
audio.play();
playPauseBtn.textContent = "⏸ Pause";
} else {
audio.pause();
playPauseBtn.textContent = "▶ Play";
}
});

