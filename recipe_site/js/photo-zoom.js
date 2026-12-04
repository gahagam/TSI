const photo = document.getElementById('recipe-photo');
const closeBtn = document.getElementById('close-photo');

// увеличить и показать кнопку
photo.addEventListener('click', () => {
    photo.classList.add('zoomed'); 
    closeBtn.style.display = 'block'; 
});

// Клик по крестику — закрыть
closeBtn.addEventListener('click', () => {
    photo.classList.remove('zoomed');
    closeBtn.style.display = 'none'; 
});

// Esc 
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        photo.classList.remove('zoomed');
        closeBtn.style.display = 'none';
    }
});