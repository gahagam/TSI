// динамические ингредиенты

const addBtn = document.getElementById('add-ingredient');
const list = document.getElementById('ingredients-list');
const addError = document.getElementById('err-add-ing');

addBtn.addEventListener('click', () => {
    const nameInput = document.getElementById('ing-name');
    const qtyInput = document.getElementById('ing-qty');
    const unitSelect = document.getElementById('ing-unit');

    const name = nameInput.value.trim();
    const qty = qtyInput.value.trim();
    const unit = unitSelect.value;

    if (name === '' && qty === '') {
        addError.textContent = 'Заполните название и количество ингредиента';
        return;
    }

    if (name === '') {
        addError.textContent = 'Введите название ингредиента';
        return;
    }

    if (qty === '') {
        addError.textContent = 'Введите количество ингредиента';
        return;
    }


    if (Number(qty) <= 0) {
        addError.textContent = 'Количество должно быть больше 0';
        return;
    }

    // на случай, если ошибка была
    addError.textContent = '';

    // Добавляем строку в список
    const li = document.createElement('li');
    li.innerHTML = `<span>${name} - ${qty} ${unit}</span>
                    <button type="button" class="remove">Удалить</button>`;
    list.appendChild(li);

    nameInput.value = '';
    qtyInput.value = '';
    nameInput.classList.remove('valid');
    qtyInput.classList.remove('valid');
    nameInput.focus();

    updateSubmitButton();
});


list.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove')) {
        event.target.closest('li').remove();
        updateSubmitButton();
    }
});