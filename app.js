document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. NAVEGACIÓN Y MENÚ MÓVIL
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.setAttribute('aria-expanded', String(!mobileMenu.classList.toggle('hidden')));
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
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
    // 5. FORMULARIO DE CONTACTO
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    const resetContactBtn = document.getElementById('reset-contact-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const d = new FormData(contactForm);
            const cuerpo = `${d.get('mensaje')}\n\n${d.get('nombre')} (${d.get('correo')})`;
            window.location.href = `mailto:josuesolano2002@gmail.com?subject=${encodeURIComponent(d.get('asunto'))}&body=${encodeURIComponent(cuerpo)}`;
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

// Logos girando en las órbitas de la foto
document.addEventListener('DOMContentLoaded', () => {
    const foto = document.querySelector('.foto');
    if (!foto) return;

    const orbita = document.createElement('div');
    orbita.className = 'orbita';
    orbita.setAttribute('aria-hidden', 'true');
    foto.appendChild(orbita);

    // icono, órbita (grados), segundos por vuelta, posición inicial (fracción de vuelta)
    const logos = [
        ['fa-html5', 0, 16, 0], ['fa-css3-alt', 0, 16, 1/3], ['fa-js', 0, 16, 2/3],
        ['fa-react', 60, 20, 0], ['fa-node-js', 60, 20, 1/3], ['fa-python', 60, 20, 2/3],
        ['fa-microsoft', 120, 18, 0], ['fa-git-alt', 120, 18, 1/3], ['fa-docker', 120, 18, 2/3]
    ]
        .map(([icono, angulo, segundos, inicio]) => {
            const el = document.createElement('i');
            el.className = `fa-brands ${icono}`;
            orbita.appendChild(el);
            return { el, a: angulo * Math.PI / 180, segundos, inicio };
        });

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

    const mover = (ms) => {
        logos.forEach(({ el, a, segundos, inicio }) => {
            const t = 2 * Math.PI * (inicio + a / 9 + (quieto.matches ? 0 : ms / 1000 / segundos));
            const x = 49 * Math.cos(t);
            const y = 17.5 * Math.sin(t);
            el.style.left = `${50 + x * Math.cos(a) - y * Math.sin(a)}%`;
            el.style.top = `${50 + x * Math.sin(a) + y * Math.cos(a)}%`;
        });
        requestAnimationFrame(mover);
    };
    requestAnimationFrame(mover);
});
