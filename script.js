
const navdarToggle = document.querySelector('.navbar-toggle');

const navbarMenu = document.querySelector('.navbar-menu');

navdarToggle.addEventListener('click', () => {
    navdarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});
