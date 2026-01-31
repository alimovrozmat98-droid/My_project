const burger = document.querySelector('.burger');
const navList = document.querySelector('.header__list');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navList.classList.toggle('active');
});
