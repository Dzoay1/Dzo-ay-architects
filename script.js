document.addEventListener("DOMContentLoaded", function () {

    // MENU TOGGLE
    window.toggleMenu = function () {
        var menu = document.getElementById("nav-links");
        menu.style.display = (menu.style.display === "block") ? "none" : "block";
    };

    // COUNTERS
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        let count = 0;

        const updateCounter = () => {
            const increment = target / 50;

            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count) + suffix;
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target + suffix;
            }
        };

        updateCounter();
    });

    // DARK MODE
    const darkModeBtn = document.getElementById('dark-mode-toggle');

    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        if (darkModeBtn) darkModeBtn.innerText = '☀️';
    }

    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');

            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
                darkModeBtn.innerText = '☀️';
            } else {
                localStorage.setItem('darkMode', 'disabled');
                darkModeBtn.innerText = '🌙';
            }
        });
    }

});