(function () {
    var root = document.documentElement;
    var themeBtn = document.getElementById('theme-toggle');
    var menuBtn = document.getElementById('menu-toggle');
    var menu = document.getElementById('nav-menu');

    themeBtn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
    });

    function setMenu(open) {
        menu.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    }
    menuBtn.addEventListener('click', function () {
        setMenu(!menu.classList.contains('open'));
    });
    menu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
    });
})();
