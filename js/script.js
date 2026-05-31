/**
 * Proyecto: Carta de Cumpleaños Pompompurin Premium
 * Descripción: Comportamiento interactivo, animaciones y efectos especiales.
 */

document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    // Elementos del DOM
    const envelope = document.getElementById('envelope');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const mainApp = document.getElementById('main-app');
    
    const sorpresaBtn = document.getElementById('sorpresaBtn');
    const nombreInput = document.getElementById('nombreInput');
    const modal = document.getElementById('modalDeseo');
    const closeModal = modal.querySelector('.modal__close');
    const muteBtn = document.getElementById('muteBtn');
    const themeToggle = document.getElementById('themeToggle');
    const copyBtn = document.getElementById('copyBtn');
    const audio = document.getElementById('birthdayAudio');

    // 1. Manejo del Sobre (Apertura al hacer clic en cualquier parte del sobre)
    envelope.addEventListener('click', () => {
        if (envelope.classList.contains('is-opening')) return;
        
        envelope.classList.add('is-opening');
        
        setTimeout(() => {
            envelopeWrapper.classList.add('open');
            mainApp.classList.remove('hidden');
            
            // Efecto inicial de confeti suave
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#F7D86B', '#FFD6E0', '#FFF3C4']
            });
        }, 1200);
    });

    // 2. Eventos Principales
    sorpresaBtn.addEventListener('click', () => {
        showSurprise("Raquel");
    });

    copyBtn.addEventListener('click', () => {
        const url = new URL(window.location.href);
        // Quitamos el parámetro de nombre ya que es fijo
        url.searchParams.delete('name');
        
        navigator.clipboard.writeText(url.toString()).then(() => {
            const msg = document.getElementById('copyMessage');
            msg.textContent = '¡Enlace copiado! ✨';
            setTimeout(() => msg.textContent = '', 3000);
        });
    });

    // 4. Modal
    closeModal.addEventListener('click', toggleModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) toggleModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
            toggleModal();
        }
    });

    // 5. Control de Audio
    muteBtn.addEventListener('click', () => {
        if (audio.paused) {
            playSound();
            muteBtn.innerHTML = '<span class="icon-sound">🔊</span>';
            muteBtn.setAttribute('aria-label', 'Desactivar sonido');
        } else {
            audio.pause();
            audio.currentTime = 0;
            muteBtn.innerHTML = '<span class="icon-sound">🔈</span>';
            muteBtn.setAttribute('aria-label', 'Activar sonido');
        }
    });

    // 6. Cambio de Tema (Moca/Luz)
    themeToggle.addEventListener('click', () => {
        const body = document.body;
        const icon = themeToggle.querySelector('.icon-theme');
        
        if (body.classList.contains('theme-light')) {
            body.classList.replace('theme-light', 'theme-dark');
            icon.textContent = '☀️';
        } else {
            body.classList.replace('theme-dark', 'theme-light');
            icon.textContent = '🌙';
        }
    });
}

/**
 * Muestra la sorpresa: Confeti premium, corazones y modal.
 */
function showSurprise(name) {
    // 1. Confeti Premium (Librería canvas-confetti)
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#F7D86B', '#FFB6C1']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#C79A6D', '#FFF3C4']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // 2. Corazones flotantes tradicionales (para ese toque extra)
    for (let i = 0; i < 15; i++) {
        setTimeout(createFloatingHeart, i * 150);
    }

    // 3. Preparar mensaje del modal
    const modalBody = document.getElementById('modal-body');
    const messages = [
        `¡${name}, eres una persona increíble! Que todos tus sueños se cumplan hoy y siempre.`,
        `¡Feliz día, ${name}! Pompompurin te envía un abrazo lleno de pudín y amor.`,
        `${name}, gracias por brillar tanto. ¡Disfruta tu día al máximo!`,
        `Que tu vida sea tan dulce como un caramelo y tan cálida como un abrazo de Pompompurin, ${name}.`
    ];
    
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    modalBody.textContent = randomMsg;

    playSound();
    toggleModal();
}

/**
 * Crea un elemento de corazón/pudín flotante.
 */
function createFloatingHeart() {
    const heart = document.createElement('span');
    heart.className = 'heart';
    const items = ['❤️', '💖', '🍮', '✨', '🌸', '🍮'];
    heart.textContent = items[Math.floor(Math.random() * items.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '0';
    heart.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}

function playSound() {
    const audio = document.getElementById('birthdayAudio');
    audio.volume = 0.4;
    audio.currentTime = 0;
    audio.play().catch(() => console.log("Audio bloqueado por el navegador"));
}

function toggleModal() {
    const modal = document.getElementById('modalDeseo');
    const isHidden = modal.getAttribute('aria-hidden') === 'true';
    modal.setAttribute('aria-hidden', !isHidden);
    document.body.style.overflow = isHidden ? 'hidden' : '';
}

function prefillNameFromQuery() {
    // Función desactivada ya que el nombre es fijo
}
