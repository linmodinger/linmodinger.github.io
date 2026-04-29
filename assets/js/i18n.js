(function () {
    const STORAGE_KEY = 'site-lang';
    const LANGS = ['nl', 'de', 'en'];
    const LABELS = { nl: 'NL', de: 'DE', en: 'EN' };
    const DEFAULT = 'en';

    function applyLang(lang) {
        if (!LANGS.includes(lang)) lang = DEFAULT;
        document.documentElement.setAttribute('data-lang', lang);
        document.documentElement.setAttribute('lang', lang);
        localStorage.setItem(STORAGE_KEY, lang);

        document.querySelectorAll('.lang-switch').forEach(sw => {
            const label = sw.querySelector('.lang-switch__current');
            if (label) label.textContent = LABELS[lang];
            sw.querySelectorAll('.lang-switch__menu button[data-lang]').forEach(btn => {
                btn.setAttribute('aria-selected', btn.dataset.lang === lang ? 'true' : 'false');
            });
        });

        document.querySelectorAll('[data-placeholder-' + lang + ']').forEach(el => {
            el.setAttribute('placeholder', el.getAttribute('data-placeholder-' + lang));
        });
    }

    function closeAll(except) {
        document.querySelectorAll('.lang-switch.is-open').forEach(sw => {
            if (sw === except) return;
            sw.classList.remove('is-open');
            const trigger = sw.querySelector('.lang-switch__trigger');
            const menu = sw.querySelector('.lang-switch__menu');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
            if (menu) menu.setAttribute('hidden', '');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        const current = document.documentElement.getAttribute('data-lang') || DEFAULT;
        applyLang(current);

        document.querySelectorAll('.lang-switch').forEach(sw => {
            const trigger = sw.querySelector('.lang-switch__trigger');
            const menu = sw.querySelector('.lang-switch__menu');

            if (trigger && menu) {
                trigger.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const open = sw.classList.toggle('is-open');
                    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
                    if (open) {
                        menu.removeAttribute('hidden');
                        closeAll(sw);
                    } else {
                        menu.setAttribute('hidden', '');
                    }
                });
            }

            sw.querySelectorAll('.lang-switch__menu button[data-lang]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    applyLang(btn.dataset.lang);
                    closeAll();
                });
            });
        });

        document.addEventListener('click', () => closeAll());
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeAll();
        });
    });
})();
