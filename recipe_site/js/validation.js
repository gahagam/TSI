// Список проверяемых полей
const fields = [
    { input: 'recipe-name', error: 'err-name', message: 'Введите название от 3 до 50 символов (только буквы)' },
    { input: 'recipe-cal', error: 'err-cal', message: 'Калорийность должна быть целым числом от 1 до 2000' },
    { input: 'recipe-time', error: 'err-time', message: 'Время должно быть целым числом от 5 до 1440 минут' },
    { input: 'ing-name', error: 'err-ing', message: 'Введите ингредиент: только буквы, от 2 до 40 символов' },
    { input: 'ing-qty', error: 'err-qty', message: 'Введите количество от 1 до 10000' },
    { input: 'step1', error: 'err-step', message: 'Описание шага должно быть не короче 20 символов' }
];

// проверка поля с ошибкой 
function checkField(item) {
    const input = document.getElementById(item.input);
    const errorSpan = document.getElementById(item.error);
    const isValid = input.checkValidity();

    input.classList.toggle('valid', isValid);
    input.classList.toggle('invalid', !isValid);
    errorSpan.textContent = isValid ? '' : item.message;

    return isValid;
}

// Проверка связи сложность + время
function checkDifficultyTime() {
    const difficulty = document.getElementById('recipe-difficulty');
    const time = document.getElementById('recipe-time');
    const timeError = document.getElementById('err-time');

    if (!time.checkValidity()) return false;

    const isBad = difficulty.value === 'hard' && Number(time.value) < 45;

    if (isBad) {
        time.classList.remove('valid');
        time.classList.add('invalid');
        timeError.textContent = 'Для сложного рецепта время должно быть не меньше 45 минут';
    } else {
        time.classList.remove('invalid');
        timeError.textContent = '';
    }
    return !isBad;
}


//  проверка для вкл/выкл кнопку 
function isFormValid() {
    let allValid = true;

    fields.forEach(item => {
        if (!document.getElementById(item.input).checkValidity()) allValid = false;
    });

    const difficulty = document.getElementById('recipe-difficulty');
    const time = document.getElementById('recipe-time');
    if (time.checkValidity() && difficulty.value === 'hard' && Number(time.value) < 30) {
        allValid = false;
    }

    return allValid;
}

// для отправки(getElementById) 
function checkForm() {
    let allValid = true;
    fields.forEach(item => {
        if (!checkField(item)) allValid = false;
    });
    if (!checkDifficultyTime()) allValid = false;
    return allValid;
}

// Включить/выключить кнопку 
function updateSubmitButton() {
    document.getElementById('submit-btn').disabled = !isFormValid();
}

// На каждое поле проверка при вводе и при уходе
fields.forEach(item => {
    const input = document.getElementById(item.input);

    input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
            input.classList.remove('invalid');
            document.getElementById(item.error).textContent = '';
        }
        // если это время, перепроверяем связь со сложностью
        if (item.input === 'recipe-time') {
            checkDifficultyTime();
        }
        updateSubmitButton();
    });

    input.addEventListener('blur', () => {
        checkField(item);
        // если это время, перепроверяем связь со сложностью
        if (item.input === 'recipe-time') {
            checkDifficultyTime();
        }
        updateSubmitButton();
    });
});

// Смена сложности перепроверяет время (если оно уже введено)
document.getElementById('recipe-difficulty').addEventListener('change', () => {
    if (document.getElementById('recipe-time').value !== '') {
        checkDifficultyTime();
    }
    updateSubmitButton();
});

// Отправка
document.getElementById('recipe-form').addEventListener('submit', function (event) {
    event.preventDefault();
    if (checkForm()) alert('Форма валидна!');
});

// Сброс
document.getElementById('recipe-form').addEventListener('reset', function () {
    setTimeout(() => {
        fields.forEach(item => {
            document.getElementById(item.input).classList.remove('valid', 'invalid');
            document.getElementById(item.error).textContent = '';
        });
        document.getElementById('submit-btn').disabled = true;
    }, 0);
});

// При загрузке кнопка выключена
document.getElementById('submit-btn').disabled = true;