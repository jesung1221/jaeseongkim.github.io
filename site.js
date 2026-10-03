// Shared behaviour for all pages.

// Add a border under the nav once the page is scrolled.
(function () {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const update = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
})();

// Highlight the nav link of the section currently in view.
(function () {
    const links = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const byId = {};
    links.forEach(a => { byId[a.getAttribute('href').slice(1)] = a; });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(a => a.classList.remove('active'));
            const link = byId[entry.target.id];
            if (link) link.classList.add('active');
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    Object.keys(byId).forEach(id => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
})();

