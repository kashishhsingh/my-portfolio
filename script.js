
// 1. Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// 2. Typing effect for developer title
const titles = [
    "Aspiring Full Stack Developer",
    "Web Development Enthusiast",
    "Always Learning & Building"
];

const titleElement = document.querySelector(".hero h2");

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentTitle = titles[titleIndex];

    if (!deleting) {
        titleElement.textContent =
            currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {
        titleElement.textContent =
            currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

if (titleElement) {
    typeEffect();
}


// 3. Reveal sections when scrolling
const revealElements = document.querySelectorAll(
    '.section, .project-card, .hero-card, .skill-card'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
});


// 4. Update active navigation link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + currentSection
        );
    });
});


// 5. Console message
console.log("Welcome to Kashish's Portfolio!");
