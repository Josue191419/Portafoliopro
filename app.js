document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. NAVEGACIÓN Y MENÚ MÓVIL
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ==========================================
    // 2. CAMBIO DE TEMA (MODO CLARO / OSCURO)
    // ==========================================
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    const applyTheme = (theme) => {
        if (theme === 'light') {
            document.documentElement.classList.add('light');
            if (themeIcon) themeIcon.className = 'fa-solid fa-moon text-sky-500';
        } else {
            document.documentElement.classList.remove('light');
            if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-amber-400';
        }
    };

    const savedTheme = localStorage.getItem('user_theme') || 'dark';
    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isLight = document.documentElement.classList.contains('light');
            const newTheme = isLight ? 'dark' : 'light';
            applyTheme(newTheme);
            localStorage.setItem('user_theme', newTheme);
        });
    }

    // ==========================================
    // 3. FILTRADO DE PROYECTOS
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-sky-500', 'text-slate-950');
                b.classList.add('bg-slate-800', 'text-brandMute');
            });

            btn.classList.add('active', 'bg-sky-500', 'text-slate-950');
            btn.classList.remove('bg-slate-800', 'text-brandMute');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 4. MODAL DE CURRÍCULUM PREVIEW
    // ==========================================
    const cvBtn = document.getElementById('cv-btn');
    const cvModal = document.getElementById('cv-modal');
    const closeCvBtn = document.getElementById('close-cv-modal-btn');
    const closeCvBtnSec = document.getElementById('close-cv-modal-btn-secondary');

    const toggleModal = (show) => {
        if (cvModal) {
            cvModal.classList.toggle('hidden', !show);
            cvModal.classList.toggle('flex', show);
        }
    };

    if (cvBtn) cvBtn.addEventListener('click', (e) => { e.preventDefault(); toggleModal(true); });
    if (closeCvBtn) closeCvBtn.addEventListener('click', () => toggleModal(false));
    if (closeCvBtnSec) closeCvBtnSec.addEventListener('click', () => toggleModal(false));

    if (cvModal) {
        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) toggleModal(false);
        });
    }

    // ==========================================
    // 5. FORMULARIO DE CONTACTO
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    const resetContactBtn = document.getElementById('reset-contact-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (contactSuccess) contactSuccess.classList.remove('hidden');
        });
    }

    if (resetContactBtn) {
        resetContactBtn.addEventListener('click', () => {
            if (contactForm) contactForm.reset();
            if (contactSuccess) contactSuccess.classList.add('hidden');
        });
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const cvBtn = document.getElementById('cv-btn');
    const cvModal = document.getElementById('cv-modal');
    const closeBtn = document.getElementById('close-cv-modal-btn');
    const closeBtnSec = document.getElementById('close-cv-modal-btn-secondary');

    // Abrir modal
    if (cvBtn && cvModal) {
        cvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cvModal.classList.remove('hidden');
            cvModal.classList.add('flex');
        });
    }

    // Cerrar modal
    const cerrar = () => {
        if (cvModal) {
            cvModal.classList.add('hidden');
            cvModal.classList.remove('flex');
        }
    };

    if (closeBtn) closeBtn.addEventListener('click', cerrar);
    if (closeBtnSec) closeBtnSec.addEventListener('click', cerrar);

    // Cerrar al hacer clic en el fondo oscuro
    if (cvModal) {
        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) cerrar();
        });
    }
});