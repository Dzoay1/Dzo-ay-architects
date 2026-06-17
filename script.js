function toggleMenu() {
    var menu = document.getElementById("nav-links");
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    const target = +counter.getAttribute('data-target');

    let count = 0;

    const updateCounter = () => {

        const increment = target / 50;

        if(count < target){

            count += increment;

            counter.innerText = Math.ceil(count);

            setTimeout(updateCounter, 30);

        }else{

            counter.innerText = target;

        }

    };

    updateCounter();

});

const darkModeBtn = document.getElementById('dark-mode-toggle');

// Load saved mode
if(localStorage.getItem('darkMode') === 'enabled'){
    document.body.classList.add('dark-mode');

    if(darkModeBtn){
        darkModeBtn.innerText = '☀️';
    }
}

if(darkModeBtn){

    darkModeBtn.addEventListener('click', () => {

        document.body.classList.toggle('dark-mode');

        if(document.body.classList.contains('dark-mode')){

            localStorage.setItem('darkMode', 'enabled');
            darkModeBtn.innerText = '☀️';

        }else{

            localStorage.setItem('darkMode', 'disabled');
            darkModeBtn.innerText = '🌙';

        }

    });

}