const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');
const navbar = document.querySelector('.navbar');
const backToTop = document.querySelector('.back-to-top');
let lastScrollY = Math.max(0, window.scrollY);

function updateScrollControls() {
    const scrollY = Math.max(0, window.scrollY);
    const movement = scrollY - lastScrollY;
    backToTop.classList.toggle('is-visible', scrollY > 0);

    if (scrollY <= 12) {
        navbar.classList.remove('is-hidden');
        lastScrollY = scrollY;
    } else if (Math.abs(movement) >= 6) {
        navbar.classList.toggle('is-hidden', movement > 0);
        lastScrollY = scrollY;
    }
}

window.addEventListener('scroll', updateScrollControls, { passive: true });
window.addEventListener('pageshow', updateScrollControls);
updateScrollControls();

if (motionAllowed.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                const element = entry.target;
                element.classList.add('animate__animated', element.dataset.animate);
                observer.unobserve(element);
            }
        }
    }, { rootMargin: '0px 0px 40px 0px' });

    document.querySelectorAll('[data-animate]').forEach((element) => {
        observer.observe(element);
    });
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const clouds = document.querySelectorAll('.cloud');

document.addEventListener('pointermove', (event) => {
    if (!motionAllowed.matches || !finePointer.matches) return;

    const horizontal = event.clientX / window.innerWidth - 0.5;
    const vertical = event.clientY / window.innerHeight - 0.5;

    clouds.forEach((cloud, index) => {
        const distance = 26 * (index + 1);
        cloud.style.transform = `translate(${horizontal * distance}px, ${vertical * distance}px)`;
    });
}, { passive: true });
