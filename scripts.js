

const toggleButton = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav');

if (toggleButton && navMenu) {
  toggleButton.addEventListener('click', function () {
    navMenu.classList.toggle('active');
  });
}
