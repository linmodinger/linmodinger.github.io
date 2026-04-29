(function () {
    const STORAGE_KEY = 'cs-lang';
    const DEFAULT = 'nl';

    document.addEventListener('DOMContentLoaded', () => {
        const toggle = document.querySelector('.case-study__lang');
        if (!toggle) return;

        const buttons = toggle.querySelectorAll('button[data-lang]');
        const stored = localStorage.getItem(STORAGE_KEY);
        const initial = stored === 'en' || stored === 'nl' ? stored : DEFAULT;

        setLang(initial);

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                setLang(btn.dataset.lang);
            });
        });

        function setLang(lang) {
            document.body.classList.remove('js-lang-nl', 'js-lang-en');
            document.body.classList.add('js-lang-' + lang);
            buttons.forEach(b => {
                b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
            });
            localStorage.setItem(STORAGE_KEY, lang);
        }
    });
})();
