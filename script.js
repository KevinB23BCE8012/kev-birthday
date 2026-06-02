// =========================
// MUSIC SYSTEM
// =========================

const audio = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

function toggleMusic() {

    audio.volume = 1.0;

    if (!playing) {
        audio.play();
        musicBtn.innerText = "🔇 Pause Music";
    } else {
        audio.pause();
        musicBtn.innerText = "🔊 Play Music";
    }

    playing = !playing;
}

// =========================
// PAGE NAVIGATION
// =========================

function show(id) {

    document
    .querySelectorAll(".section")
    .forEach(section => {
        section.classList.remove("active");
    });

    document
    .getElementById(id)
    .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function nextPage(pageNumber) {
    show("page" + pageNumber);
}

// =========================
// PASSWORDS
// =========================

// Real password for Kairav

const password = "Aruu is the best";

// Testing password for you

const devPassword = "kevin123";

// =========================
// ITALY BIRTHDAY
// =========================

// June 3rd 2026
// 12:00 AM Italy (CEST)

const target = new Date(
    "2026-06-03T00:00:00+02:00"
).getTime();

// =========================
// COUNTDOWN
// =========================

const timerElement =
document.getElementById("timer");

function updateTimer() {

    const now = Date.now();

    const diff = target - now;

    if (diff <= 0) {

        timerElement.innerHTML =
        "🎉 It's Birthday Time 🎉";

        return;
    }

    const days =
    Math.floor(
        diff /
        (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        (diff %
        (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
        (diff %
        (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds =
    Math.floor(
        (diff %
        (1000 * 60))
        /
        1000
    );

    timerElement.innerHTML = `
        ${days} Days<br>
        ${hours} Hours<br>
        ${minutes} Minutes<br>
        ${seconds} Seconds
    `;
}

updateTimer();

setInterval(
    updateTimer,
    1000
);

// =========================
// UNLOCK SYSTEM
// =========================

function unlock() {

    const entered =
    document
    .getElementById("pass")
    .value
    .trim();

    const error =
    document
    .getElementById("error");

    // ---------------------
    // DEV PASSWORD
    // Bypasses countdown
    // ---------------------

    if (
        entered.toLowerCase() ===
        devPassword.toLowerCase()
    ) {

        show("page1");

        audio.play();

        playing = true;

        musicBtn.innerText =
        "🔇 Pause Music";

        return;
    }

    // ---------------------
    // REAL PASSWORD
    // ---------------------

    if (Date.now() < target) {

        error.innerText =
        "🎂 Not yet... The surprise unlocks at midnight in Italy ❤️";

        return;
    }

    if (
        entered.toLowerCase() ===
        password.toLowerCase()
    ) {

        show("page1");

        audio.play();

        playing = true;

        musicBtn.innerText =
        "🔇 Pause Music";

    } else {

        error.innerText =
        "❌ That's not the special password.";
    }
}

// =========================
// ENTER KEY SUPPORT
// =========================

document
.getElementById("pass")
.addEventListener(
    "keypress",
    function(e) {

        if (e.key === "Enter") {
            unlock();
        }
    }
);

// =========================
// BROWSER AUTOPLAY FIX
// =========================

document.addEventListener(
    "click",
    () => {

        if (
            playing &&
            audio.paused
        ) {

            audio.play();
        }
    },
    { once: true }
);