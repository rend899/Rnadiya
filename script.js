// GANTI TANGGAL JADIAN DI SINI
const tanggalJadian = new Date(
    "2026-12-24T00:00:00+07:00"
);

const formatTanggal = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta"
});

document.getElementById("anniversary").textContent =
    formatTanggal.format(tanggalJadian) + " ♡";

const intro = document.getElementById("intro");
const start = document.getElementById("start");
const particles = document.getElementById("particles");
const memories = document.getElementById("memories");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let sudahDiklik = false;

// Fungsi menampilkan halaman kenangan
function bukaKenangan() {
    memories.hidden = false;
    intro.classList.add("exit");

    setTimeout(() => {
        intro.remove();
    }, 1000);
}

// Animasi awal
start.addEventListener("click", async () => {
    if (sudahDiklik) return;
    sudahDiklik = true;

    if (reduceMotion) {
        bukaKenangan();
        return;
    }

    start.style.display = "none";
    intro.classList.add("assemble");

    const lebar = window.innerWidth;
    const tinggi = window.innerHeight;

    const tengahX = lebar / 2;
    const tengahY = tinggi / 2;

    const skala = Math.min(lebar, tinggi) * 0.021;
    const jumlah = 90;

    const simbol = ["🌸", "💕", "♥", "♡", "🌷"];
    const animasi = [];

    for (let i = 0; i < jumlah; i++) {

        const t = (i / jumlah) * Math.PI * 2;

        // Rumus membentuk hati
        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        const targetX = tengahX + x * skala;
        const targetY = tengahY - y * skala;

        const el = document.createElement("span");
        el.className = "particle";

        el.textContent = simbol[
            Math.floor(Math.random() * simbol.length)
        ];

        el.style.fontSize =
            13 + Math.random() * 9 + "px";

        particles.appendChild(el);

        const awalX = Math.random() * lebar;
        const delay = i * 15;

        const gerakan = el.animate([
            {
                transform:
                    `translate(${awalX}px, -40px) rotate(-90deg)`,
                opacity: 0
            },
            {
                transform:
                    `translate(${awalX}px, ${targetY * 0.5}px) rotate(30deg)`,
                opacity: 1,
                offset: 0.45
            },
            {
                transform:
                    `translate(${targetX}px, ${targetY}px) rotate(0deg)`,
                opacity: 1
            }
        ], {
            duration: 2400,
            delay: delay,
            easing: "ease-in-out",
            fill: "forwards"
        });

        animasi.push(gerakan.finished);
    }

    // Tunggu semua partikel membentuk hati
    await Promise.allSettled(animasi);

    // Tahan sebentar sebelum membuka kenangan
    setTimeout(bukaKenangan, 1000);
});

// Tombol surat
const tombolSurat = document.getElementById("open-letter");
const surat = document.getElementById("letter");

tombolSurat.addEventListener("click", () => {
    surat.hidden = !surat.hidden;

    tombolSurat.textContent = surat.hidden
        ? "💌 Buka surat kecil"
        : "Tutup surat ♡";

    tombolSurat.setAttribute(
        "aria-expanded",
        String(!surat.hidden)
    );
});
