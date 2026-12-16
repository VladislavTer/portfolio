document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');

            if (!targetId || targetId === '#') {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    const animatedElements = document.querySelectorAll(
        '.header__logo, .header__nav, .header__status, .header__arrows, .header__title, .header__badge, .header__tags, .about-me__sidebar, .about-me__left, .about-me__right, .works__title, .works__subtitle, .works__stamp, .work-card, .price, .price__card, .footer__left, .footer__right'
    );

    if (!('IntersectionObserver' in window)) {
        animatedElements.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    animatedElements.forEach((el) => {
        el.classList.add('reveal');
    });

    document.querySelectorAll('.works__list .work-card, .price__grid .price__card').forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach((el) => {
        observer.observe(el);
    });
});