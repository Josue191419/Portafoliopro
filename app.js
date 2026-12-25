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

    // Iconos que recorren los dos triángulos de la estrella
    const triangulos = [
        [[50, 1], [92.4, 74.5], [7.6, 74.5]],
        [[50, 99], [7.6, 25.5], [92.4, 25.5]]
    ];
    const grupos = [
        ['fa-html5', 'fa-css3-alt', 'fa-js', 'fa-react', 'fa-node-js'],
        ['fa-python', 'fa-microsoft', 'fa-git-alt', 'fa-docker']
    ];
    const logos = grupos.flatMap((iconos, t) => iconos.map((icono, i) => {
        const el = document.createElement('i');
        el.className = `fa-brands ${icono}`;
        orbita.appendChild(el);
        return { el, puntos: triangulos[t], inicio: i / iconos.length };
    }));

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

    const mover = (ms) => {
        const avance = quieto.matches ? 0 : ms / 24000; // 24 segundos por vuelta
        logos.forEach(({ el, puntos, inicio }) => {
            const p = ((inicio + avance) % 1) * 3;
            const lado = Math.floor(p);
            const [x1, y1] = puntos[lado];
            const [x2, y2] = puntos[(lado + 1) % 3];
            el.style.left = `${x1 + (x2 - x1) * (p - lado)}%`;
            el.style.top = `${y1 + (y2 - y1) * (p - lado)}%`;
        });
        requestAnimationFrame(mover);
    };
    requestAnimationFrame(mover);
});

// Animaciones: boceto a color, páginas y estrellas
document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Estrellas: [sección, arriba %, derecha %, tamaño px]
    const secciones = document.querySelectorAll('section[id]');
    secciones.forEach((seccion, n) => {
        [[10, 6, 18], [78, 3, 12], [45, 46, 10]].forEach(([arriba, derecha, tam], i) => {
            const estrella = document.createElement('i');
            estrella.className = 'fa-solid fa-star estrella';
            estrella.setAttribute('aria-hidden', 'true');
            estrella.style.cssText = `top:${arriba}%;right:${derecha}%;font-size:${tam}px;animation-delay:-${n + i * 2}s`;
            seccion.appendChild(estrella);
        });
    });

    if (!('IntersectionObserver' in window)) return;

    const observador = new IntersectionObserver((entradas) => {
        entradas.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
            setTimeout(() => target.classList.remove('cerrada', 'boceto'), i * 150);
            observador.unobserve(target);
        });
    }, { threshold: 0.25 });

    document.querySelectorAll('.project-card').forEach((tarjeta) => {
        tarjeta.classList.add('pagina', 'cerrada', 'boceto');
        observador.observe(tarjeta);
    });

    const foto = document.querySelector('.foto');
    if (foto) {
        foto.classList.add('boceto');
        setTimeout(() => foto.classList.remove('boceto'), 600);
    }
});


// Video solo detrás de la foto
document.addEventListener('DOMContentLoaded', () => {
    const foto = document.querySelector('.foto');
    if (!foto) return;

    // Si quedó un <video> pegado en el HTML, se toma su archivo y se quita del encabezado
    let archivo = 'whatsapp-video-2026-12-24-at-7.08.24-pm.mp4';
    document.querySelectorAll('video').forEach((v) => {
        const src = v.getAttribute('src') || v.querySelector('source')?.getAttribute('src');
        if (src) archivo = src;
        v.remove();
    });

    const video = document.createElement('video');
    video.className = 'video-fondo';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    video.setAttribute('aria-hidden', 'true');
    video.src = archivo;
    foto.appendChild(video);
});

// Interruptor sol / luna
document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('theme-toggle');
    const check = document.getElementById('tema-check');
    if (!boton || !check) return;
    check.checked = !document.documentElement.classList.contains('light');
    check.addEventListener('change', () => boton.click());
});