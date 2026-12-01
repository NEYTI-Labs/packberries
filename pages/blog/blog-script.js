const sorts = [];

document.querySelectorAll('[data-sort]').forEach((root) => {
    const btn = root.querySelector('.blog-filters__btn');
    const current = root.querySelector('.blog-sort__current');
    const list = root.querySelector('.blog-sort__list');
    if (!btn || !current || !list) return;

    const options = [...list.querySelectorAll('.blog-sort__option')];
    const visibleOptions = () => options.filter((o) => !o.closest('li').hidden);

    const isOpen = () => !list.hidden;
    const open = () => {
        list.hidden = false;
        root.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
    };
    const close = ({ focusButton = false } = {}) => {
        if (!isOpen()) return;
        list.hidden = true;
        root.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        if (focusButton) btn.focus();
    };
    const focusOption = (index) => {
        const items = visibleOptions();
        if (!items.length) return;
        items[(index + items.length) % items.length].focus();
    };

    btn.addEventListener('click', () => (isOpen() ? close() : open()));

    btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        open();
        focusOption(e.key === 'ArrowDown' ? 0 : -1);
    });

    list.addEventListener('keydown', (e) => {
        const items = visibleOptions();
        const index = items.indexOf(document.activeElement);
        const moves = {
            ArrowDown: index + 1,
            ArrowUp: index - 1,
            Home: 0,
            End: -1,
        };
        if (!(e.key in moves)) return;
        e.preventDefault();
        focusOption(moves[e.key]);
    });

    options.forEach((option) => {
        option.addEventListener('click', () => {
            options.forEach((o) => {
                o.closest('li').hidden = o === option;
            });
            current.textContent = option.textContent;
            root.dataset.value = option.dataset.value;
            close({ focusButton: true });
            root.dispatchEvent(new CustomEvent('sort:change', {
                bubbles: true,
                detail: { value: option.dataset.value },
            }));
        });
    });

    root.addEventListener('focusout', (e) => {
        if (e.relatedTarget && !root.contains(e.relatedTarget)) close();
    });

    sorts.push({ root, close });
});

if (sorts.length) {
    document.addEventListener('click', (e) => {
        sorts.forEach(({ root, close }) => {
            if (!root.contains(e.target)) close();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        sorts.forEach(({ root, close }) => {
            close({ focusButton: root.contains(document.activeElement) });
        });
    });
}
