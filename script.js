
/* =========================
   SMOOTH SCROLL (MODERN)
========================= */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetEl = document.querySelector(targetId);

        if (targetEl) {
            targetEl.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =========================
   SCROLL REVEAL (MODERN WAY)
   IntersectionObserver (FAST + CLEAN)
========================= */
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(el => observer.observe(el));


/* =========================
   MODERN TYPING EFFECT
========================= */
const text = "Suganya Elangovan";

let i = 0;
let isDeleting = false;

function typing() {
    const h1 = document.querySelector(".typing");
    if (!h1) return;

    let displayText = text.substring(0, i);

    h1.innerHTML = `${displayText}<span class="cursor">|</span>`;

    if (!isDeleting) {
        i++;

        if (i > text.length) {
            isDeleting = true;
            setTimeout(typing, 1200);
            return;
        }
    } else {
        i--;

        if (i < 0) {
            isDeleting = false;
            i = 0;
        }
    }

    setTimeout(typing, isDeleting ? 70 : 120);
}

typing();


/* =========================
   OPTIONAL: NAV ACTIVE STATE
========================= */
const sections = document.querySelectorAll("section, header");

window.addEventListener("scroll", () => {
    let scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
        if (
            scrollPos >= sec.offsetTop &&
            scrollPos < sec.offsetTop + sec.offsetHeight
        ) {
            document.querySelectorAll("nav a").forEach(a => {
                a.classList.remove("active-link");
                if (a.getAttribute("href") === `#${sec.id}`) {
                    a.classList.add("active-link");
                }
            });
        }
    });
});