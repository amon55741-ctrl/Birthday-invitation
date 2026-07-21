// ==========================
// Elements
// ==========================

const container = document.querySelector(".container");
const seal = document.getElementById("seal");
const video = document.getElementById("letter");
const music = document.getElementById("music");
const scrollBtn = document.getElementById("scrollBtn");

// ==========================
// Open Envelope
// ==========================

seal.addEventListener("click", () => {
document.querySelector(".open-text").style.display = "none";
    // تشغيل الموسيقى
    music.play();

    // إخفاء Tap to Open مباشرة
    document.querySelector(".open-text").style.opacity = "0";

    // فتح الظرف
    container.classList.add("open");

    // إخفاء الظرف
    setTimeout(() => {

        container.classList.add("hide-envelope");

    }, 800);

    // إظهار الفيديو وتشغيله
    setTimeout(() => {

        container.classList.add("show-letter");

        video.currentTime = 0;

        video.play();

        // إظهار Scroll بعد ثانيتين من بداية الفيديو
        setTimeout(() => {

            container.classList.add("show-scroll");

        }, 2000);

    }, 900);

});

    // إظهار الفيديو وتشغيله
    setTimeout(() => {

        container.classList.add("show-letter");

        video.currentTime = 0;

        video.play();

    }, 1300);




// ==========================
// Scroll Down
// ==========================

scrollBtn.addEventListener("click", () => {

    document.getElementById("invitation").scrollIntoView({

        behavior: "smooth"

    });

});

// ==========================
// Countdown
// ==========================

// غيري التاريخ هنا
const eventDate = new Date("December 25, 2026 16:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function updateCountdown() {

    const now = new Date().getTime();

    const distance = eventDate - now;

    if (distance <= 0) {

        days.innerHTML = "00";
        hours.innerHTML = "00";
        minutes.innerHTML = "00";
        seconds.innerHTML = "00";

        return;

    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));

    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const s = Math.floor((distance % (1000 * 60)) / 1000);

    days.innerHTML = String(d).padStart(2, "0");
    hours.innerHTML = String(h).padStart(2, "0");
    minutes.innerHTML = String(m).padStart(2, "0");
    seconds.innerHTML = String(s).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);