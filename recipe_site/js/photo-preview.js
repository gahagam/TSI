const fileInput = document.getElementById('photo-input');
const previewImg = document.getElementById('recipe-photo');

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];

    if (file) {
        previewImg.src = URL.createObjectURL(file);
        previewImg.style.display = 'block'; 
    } else {
        previewImg.style.display = 'none';
    }
});