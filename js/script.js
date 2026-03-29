document.addEventListener('DOMContentLoaded', function() {
    const links = [...document.querySelectorAll('.main-nav a')];

    // Smooth scroll para seções
    links.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href').slice(1);
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;

            window.scrollTo({
                top: targetEl.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    const sections = document.querySelectorAll('main section');
    const heroLinks = [...document.querySelectorAll('.hero-link')];

    function updateActive(targetId) {
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${targetId}`));
        heroLinks.forEach(heroLink => heroLink.classList.toggle('active', heroLink.getAttribute('href').endsWith(`#${targetId}`)));
    }

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 110;

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
                const id = section.getAttribute('id');
                updateActive(id);
            }
        });
    });

    heroLinks.forEach(heroLink => {
        heroLink.addEventListener('click', () => {
            heroLinks.forEach(l => l.classList.remove('active'));
            heroLink.classList.add('active');
        });
    });

    // dark mode
    const themeToggle = document.getElementById('theme-toggle');
    const themeStatus = document.getElementById('theme-mode-status');
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark', currentTheme === 'dark');
    themeToggle.textContent = currentTheme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
    themeToggle.setAttribute('aria-pressed', currentTheme === 'dark');
    themeStatus.textContent = currentTheme === 'dark' ? 'Modo escuro ativado' : 'Modo claro ativado';

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.textContent = isDark ? 'Modo Claro' : 'Modo Escuro';
        themeToggle.setAttribute('aria-pressed', isDark);
        themeStatus.textContent = isDark ? 'Modo escuro ativado' : 'Modo claro ativado';
    });

    // efeitos em cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, idx) => {
        card.style.animation = `cardFade 0.6s ease ${idx * 0.1}s both`;
    });
});

// Animação para cards com keyframes via JS (injetado)
const style = document.createElement('style');
style.textContent = `@keyframes cardFade {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);