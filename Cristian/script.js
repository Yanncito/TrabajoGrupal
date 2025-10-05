const toggleMenuElement = document.getElementById('tog-menu');
const mainMenuElement = document.getElementById('main-menu');


toggleMenuElement.addEventListener('click',() => {
    mainMenuElement.classList.toggle('main-menu--show');
} )
