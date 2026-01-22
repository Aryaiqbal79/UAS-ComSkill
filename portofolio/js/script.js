/* ========================================
   VARIABLES & CONFIG
   ======================================== */

const config = {
    typingTexts: ['Web Developer', 'Frontend Developer', 'UI/UX Enthusiast'],
    typingSpeed: 100,
    deletingSpeed: 50,
    delayBetweenTexts: 2000,
};

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

/* ========================================
   THEME TOGGLE (Dark Mode)
   ======================================== */

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

/**
 * Initialize theme pada load
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

/**
 * Set theme dan simpan ke localStorage
 */
function setTheme(theme) {
    if (theme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        htmlElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

/**
 * Toggle theme
 */
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});

/* ========================================
   TYPING ANIMATION
   ======================================== */

const typingElement = document.getElementById('typing');
const cursorElement = document.querySelector('.cursor');

/**
 * Typing animation function
 */
function typeText() {
    const currentText = config.typingTexts[currentTextIndex];

    if (!isDeleting) {
        // Typing
        if (currentCharIndex < currentText.length) {
            typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            setTimeout(typeText, config.typingSpeed);
        } else {
            // Selesai typing, tunggu sebelum delete
            isDeleting = true;
            setTimeout(typeText, config.delayBetweenTexts);
        }
    } else {
        // Deleting
        if (currentCharIndex > 0) {
            typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            setTimeout(typeText, config.deletingSpeed);
        } else {
            // Selesai delete, lanjut ke text berikutnya
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % config.typingTexts.length;
            setTimeout(typeText, config.typingSpeed);
        }
    }
}

// Start typing animation
typeText();

/* ========================================
   SCROLL REVEAL ANIMATION
   ======================================== */

/**
 * Reveal elements saat scroll
 */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('show');
        }
    });
}

// Event listener untuk scroll reveal
window.addEventListener('scroll', revealOnScroll);

// Trigger reveal saat load untuk element yang sudah terlihat
revealOnScroll();

/* ========================================
   SMOOTH SCROLL NAVIGATION
   ======================================== */

const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.querySelector('.nav-menu');

/**
 * Handle smooth scroll untuk navigation
 */
navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Offset untuk navbar

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth',
            });

            // Close mobile menu setelah click
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');

            // Update active state
            navLinks.forEach((l) => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

/* ========================================
   MOBILE HAMBURGER MENU
   ======================================== */

const hamburger = document.getElementById('hamburger');

/**
 * Toggle mobile menu
 */
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

/**
 * Close menu ketika scroll
 */
window.addEventListener('scroll', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
});

/* ========================================
   UPDATE ACTIVE NAV LINK
   ======================================== */

/**
 * Update active nav link berdasarkan scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach((link) => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === section.id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

/* ========================================
   FORM VALIDATION
   ======================================== */

const contactForm = document.getElementById('contactForm');
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    message: document.getElementById('message'),
};

/**
 * Validasi email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Tampilkan error message pada field
 */
function showError(inputName, message) {
    const formGroup = formInputs[inputName].closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    formGroup.classList.add('error');
    errorElement.textContent = message;
}

/**
 * Hapus error message dari field
 */
function clearError(inputName) {
    const formGroup = formInputs[inputName].closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    formGroup.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * Validasi form
 */
function validateForm() {
    let isValid = true;

    // Validasi name
    if (formInputs.name.value.trim() === '') {
        showError('name', 'Nama harus diisi');
        isValid = false;
    } else if (formInputs.name.value.trim().length < 3) {
        showError('name', 'Nama minimal 3 karakter');
        isValid = false;
    } else {
        clearError('name');
    }

    // Validasi email
    if (formInputs.email.value.trim() === '') {
        showError('email', 'Email harus diisi');
        isValid = false;
    } else if (!isValidEmail(formInputs.email.value.trim())) {
        showError('email', 'Format email tidak valid');
        isValid = false;
    } else {
        clearError('email');
    }

    // Validasi message
    if (formInputs.message.value.trim() === '') {
        showError('message', 'Pesan harus diisi');
        isValid = false;
    } else if (formInputs.message.value.trim().length < 10) {
        showError('message', 'Pesan minimal 10 karakter');
        isValid = false;
    } else {
        clearError('message');
    }

    return isValid;
}

/**
 * Real-time validation pada input blur
 */
Object.keys(formInputs).forEach((key) => {
    formInputs[key].addEventListener('blur', () => {
        if (key === 'name') {
            if (formInputs[key].value.trim() === '') {
                showError(key, 'Nama harus diisi');
            } else if (formInputs[key].value.trim().length < 3) {
                showError(key, 'Nama minimal 3 karakter');
            } else {
                clearError(key);
            }
        } else if (key === 'email') {
            if (formInputs[key].value.trim() === '') {
                showError(key, 'Email harus diisi');
            } else if (!isValidEmail(formInputs[key].value.trim())) {
                showError(key, 'Format email tidak valid');
            } else {
                clearError(key);
            }
        } else if (key === 'message') {
            if (formInputs[key].value.trim() === '') {
                showError(key, 'Pesan harus diisi');
            } else if (formInputs[key].value.trim().length < 10) {
                showError(key, 'Pesan minimal 10 karakter');
            } else {
                clearError(key);
            }
        }
    });

    // Clear error saat user mulai mengetik
    formInputs[key].addEventListener('input', () => {
        const formGroup = formInputs[key].closest('.form-group');
        if (formGroup.classList.contains('error')) {
            clearError(key);
        }
    });
});

/**
 * Handle form submit
 */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
        // Jika form valid, tampilkan success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = '✓ Pesan Anda berhasil dikirim! Terima kasih telah menghubungi saya.';

        contactForm.insertBefore(successMessage, contactForm.firstChild);

        // Reset form
        contactForm.reset();

        // Hapus success message setelah 5 detik
        setTimeout(() => {
            successMessage.remove();
        }, 5000);

        // Scroll ke top contact section
        contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

/* ========================================
   PROGRESS BAR ANIMATION
   ======================================== */

/**
 * Animasi progress bar ketika terlihat
 */
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    let hasAnimated = false;

    return function () {
        if (hasAnimated) return;

        const skillsSection = document.getElementById('skills');
        const skillsSectionTop = skillsSection.offsetTop;
        const skillsSectionHeight = skillsSection.clientHeight;
        const scrollPosition = window.scrollY + window.innerHeight;

        if (scrollPosition > skillsSectionTop + 100) {
            progressBars.forEach((bar) => {
                bar.style.animation = 'progressAnimation 1.5s ease forwards';
            });
            hasAnimated = true;
        }
    };
}

const animateProgress = animateProgressBars();
window.addEventListener('scroll', animateProgress);

// Trigger jika skills section sudah terlihat saat load
animateProgress();

/* ========================================
   INITIALIZATION ON LOAD
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    revealOnScroll();
    updateActiveNavLink();
});

/* ========================================
   ADDITIONAL FEATURES
   ======================================== */

/**
 * Prevent default link behavior untuk anchor
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') {
            e.preventDefault();
        }
    });
});

/**
 * Add smooth scroll behavior untuk browser yang tidak support
 */
if (!CSS.supports('scroll-behavior: smooth')) {
    document.documentElement.style.scrollBehavior = 'auto';
}
