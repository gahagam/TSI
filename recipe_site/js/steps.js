// динамические шаги

const addStepBtn = document.getElementById('add-step');
const stepsList = document.getElementById('steps-list');
const stepInput = document.getElementById('step-input');
const stepError = document.getElementById('err-step-new');

addStepBtn.addEventListener('click', () => {
    const text = stepInput.value.trim();

    if (text === '') {
        stepError.textContent = 'Введите текст шага';
        return;
    }

    if (text.length < 20) {
        stepError.textContent = 'Шаг должен быть не короче 20 символов';
        return;
    }

    stepError.textContent = '';

    const li = document.createElement('li');
    li.innerHTML = `<span>${text}</span>
                    <button type="button" class="remove-step">Удалить</button>`;
    stepsList.appendChild(li);

    stepInput.value = '';
    stepInput.classList.remove('valid'); 
    stepInput.focus();
    
    updateSubmitButton(); 
});

// Делегирование: удаление шага
stepsList.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-step')) {
        event.target.closest('li').remove();
        updateSubmitButton(); 
    }
});