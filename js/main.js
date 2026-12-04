document.addEventListener('DOMContentLoaded', () => {

    const intro = document.getElementById('intro-screen');
    const skipIntro = document.getElementById('intro-skip');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const finishIntro = () => {
        if (!intro || intro.classList.contains('is-leaving')) return;
        intro.classList.add('is-leaving');
        try { sessionStorage.setItem('sherardIntroSeen', '1'); } catch (e) {}
        window.setTimeout(() => { intro.remove(); }, 900);
    };

    let seen = false;
    try { seen = sessionStorage.getItem('sherardIntroSeen') === '1'; } catch (e) {}
    if (intro) {
        if (seen || reduceMotion) {
            intro.remove();
        } else {
            window.setTimeout(finishIntro, 2850);
            if (skipIntro) skipIntro.addEventListener('click', finishIntro);
            intro.addEventListener('click', (event) => {
                if (event.target === intro) finishIntro();
            });
        }
    }

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryImages = document.querySelectorAll('.gallery-card img');

    galleryImages.forEach((img) => {
        img.addEventListener('click', () => {
            if (!lightbox || !lightboxImg) return;
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.remove('hidden');
            lightbox.classList.add('flex');
        });
    });

    const closeLightbox = () => {
        if (!lightbox || !lightboxImg) return;
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        lightboxImg.src = '';
    };
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (intro && intro.isConnected) finishIntro();
            if (lightbox && !lightbox.classList.contains('hidden')) closeLightbox();
        }
    });

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '¡Copiado!';
                copyBtn.classList.add('border-white', 'text-white');
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.classList.remove('border-white', 'text-white');
                }, 2000);
            } catch (err) {
                console.error('Error al copiar:', err);
            }
        });
    }
});
