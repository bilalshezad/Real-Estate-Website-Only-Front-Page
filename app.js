const toggleBtn = document.getElementById('toggleBtn');
const navLinks = document.querySelector('.nav-links');

toggleBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  
});
