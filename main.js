// Use user-provided local photos (PNG). Ensure these filenames exist in assets/images/
const productSlides = [
    { key: 'black', bg1: '#e9eaec', bg2: '#d9dce2', img: 'assets/images/Black.png', alt: 'Headphones photo in black', focal: { x: 50, y: 50 }, scale: 0.9 },
    { key: 'blue',  bg1: '#e3effa', bg2: '#d1e4f7', img: 'assets/images/Blue.png',  alt: 'Headphones photo in blue',  focal: { x: 50, y: 50 }, scale: 0.9 },
    { key: 'brown', bg1: '#f0e9e0', bg2: '#e3d6c7', img: 'assets/images/brown.png', alt: 'Headphones photo in brown', focal: { x: 50, y: 50 }, scale: 0.98 }
];

const slidesRoot = document.getElementById('slides');
const dotsRoot = document.getElementById('dots');
const bgA = document.getElementById('bgA');
const bgB = document.getElementById('bgB');
let bgToggle = false;

function createSlides() {
    productSlides.forEach((s, i) => {
        const slide = document.createElement('figure');
        slide.className = 'slide';
        // slide background stays neutral; page bg will animate
        const img = document.createElement('img');
        img.src = s.img;
        img.alt = s.alt;
        img.decoding = 'async';
        img.loading = i === 0 ? 'eager' : 'lazy';
        console.log('Loading image:', s.img);
        // Per-slide focal points to avoid unwanted cropping if we switch back to cover
        if (s.focal) {
            img.style.objectPosition = `${s.focal.x}% ${s.focal.y}%`;
        }
        // Fallback: if a local file were missing, show a simple placeholder
        img.onerror = () => { img.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22500%22 height=%23300%22%3E%3Crect width=%22500%22 height=%22300%22 fill=%22%23ddd%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2220%22 fill=%22%23666%22%3ENo image%3C/text%3E%3C/svg%3E'; };
        slide.appendChild(img);
        slidesRoot.appendChild(slide);

        const dot = document.createElement('button');
        dot.className = 'dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-controls', `slide-${i}`);
        dot.addEventListener('click', () => goTo(i));
        dotsRoot.appendChild(dot);
    });
}

let idx = 0;
let timer = null;

function render() {
    const slides = [...document.querySelectorAll('.slide')];
    const dots = [...document.querySelectorAll('.dot')];
    slides.forEach((el, i) => el.classList.toggle('is-active', i === idx));
    dots.forEach((el, i) => el.setAttribute('aria-selected', String(i === idx)));

    // Animate page background to match slide - sync with image transition
    const s = productSlides[idx];
    const nextBg = `radial-gradient(1200px 600px at 70% 30%, ${s.bg1} 0%, ${s.bg2} 60%, ${s.bg2} 100%)`;
    const front = bgToggle ? bgB : bgA;
    const back  = bgToggle ? bgA : bgB;
    // Set background first, then trigger transition
    front.style.background = nextBg;
    // Force layout to ensure smooth transition
    // eslint-disable-next-line no-unused-expressions
    front.offsetHeight;
    front.classList.add('is-visible');
    back.classList.remove('is-visible');
    bgToggle = !bgToggle;

    // Remove floating animations that add margins
    const root = document.documentElement;
    root.style.setProperty('--img-active-scale', '1.0');
    root.style.setProperty('--img-float', '0px');
    // Per-photo size adjustment so full headphones are visible
    root.style.setProperty('--img-scale-adjust', String(s.scale ?? 1));
}

function goTo(i) {
    idx = (i + productSlides.length) % productSlides.length;
    render();
    restartAutoplay();
}

function next() { goTo(idx + 1); }
function prev() { goTo(idx - 1); }

function startAutoplay() {
    timer = setInterval(next, 4500);
}

function restartAutoplay() {
    clearInterval(timer);
    startAutoplay();
}

// Init
createSlides();
render();
startAutoplay();

// Controls
document.querySelector('.ctrl.next').addEventListener('click', next);
document.querySelector('.ctrl.prev').addEventListener('click', prev);

// Keyboard support
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
});

