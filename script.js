document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Staggered Animation Observer ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.revealDelay || '0s';
                entry.target.style.transitionDelay = delay;
                entry.target.classList.add('loaded');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    // --- ADVANCED MOTION EFFECTS (CORRECTED VERSION) ---
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    const navbar = document.querySelector('.navbar');

    // 1. Mouse Move Parallax Effect (Restored)
    // No necesitamos el 'hero-blob', pero podemos aplicar el efecto a la tarjeta para un look sutil.
    const heroContainer = document.querySelector('.hero-container');
    window.addEventListener('mousemove', (e) => {
        if (heroContainer) {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth) * 20 - 10;
            const y = (clientY / window.innerHeight) * 20 - 10;
            // Aplicamos un transform 3D para un efecto más suave
            heroContainer.style.transform = `perspective(1000px) rotateY(${x / 4}deg) rotateX(${-y / 4}deg) scale(1.02)`;
        }
    });
    // Reseteamos la posición cuando el ratón sale para que no se quede inclinada
    if (heroContainer) {
        heroContainer.addEventListener('mouseleave', () => {
            heroContainer.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)';
        });
    }

    // 2. Advanced Scroll Effects (Corrected Logic)
    const onScroll = () => {
        const scrollY = window.scrollY;

        // Navbar background change
        if (scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // --- LA CORRECCIÓN CLAVE ESTÁ AQUÍ ---
        if (heroSection && heroContent && heroImage) {
            const rect = heroSection.getBoundingClientRect();
            // Solo aplicamos el efecto cuando la sección hero está en la parte superior de la vista
            if (rect.top <= 0 && rect.bottom > 0) {
                // Calculamos el scroll DENTRO de la sección, no desde el inicio de la página
                const scrollDistanceInHero = Math.abs(rect.top);
                const scrollFraction = Math.min(1, scrollDistanceInHero / (heroSection.offsetHeight * 0.7));

                const scale = 1 - scrollFraction * 0.1;
                const opacity = Math.max(0, 1 - scrollFraction * 1.5);
                
                // Aplicamos el efecto al contenedor-tarjeta
                heroContainer.style.opacity = opacity;
                heroContainer.style.transform = `scale(${scale})`;
            } else if (rect.bottom <= 0) {
                // Si ya pasamos la sección, la hacemos invisible
                heroContainer.style.opacity = 0;
            } else {
                // Si estamos antes de la sección, la mantenemos visible y normal
                heroContainer.style.opacity = 1;
                // Dejamos que el transform del mouseleave haga su trabajo
            }
        }
    };
    
    // Run on load and on scroll
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // --- Ripple effect on buttons ---
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute; width: ${size}px; height: ${size}px;
                left: ${x}px; top: ${y}px; background: rgba(255, 255, 255, 0.3);
                border-radius: 50%; transform: scale(0);
                animation: ripple 0.6s linear; pointer-events: none;
            `;
            
            this.style.position = 'relative'; this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
    const style = document.createElement('style');
    style.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
    document.head.appendChild(style);

});
