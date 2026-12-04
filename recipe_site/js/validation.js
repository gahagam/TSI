// Список проверяемых полей
const fields = [
    { input: 'recipe-name', error: 'err-name', message: 'Введите название от 3 до 50 символов (только буквы)' },
    { input: 'recipe-cal', error: 'err-cal', message: 'Калорийность должна быть целым числом от 1 до 2000' },
    { input: 'recipe-time', error: 'err-time', message: 'Время должно быть целым числом от 5 до 1440 минут' }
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

// Проверка связи сложность + времая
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

// проверка для вкл/выкл кнопку 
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

    // есть ли ингредиенты в списке
    if (document.getElementById('ingredients-list').children.length === 0) {
        allValid = false;
    }

    // есть ли шаги в списке
    if (document.getElementById('steps-list').children.length === 0) {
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

    // Проверяем, есть ли ингредиенты
    if (document.getElementById('ingredients-list').children.length === 0) {
        document.getElementById('err-add-ing').textContent = 'Добавьте хотя бы один ингредиент';
        allValid = false;
    }

    // проверяем, есть ли шаги
    const stepsError = document.getElementById('err-step-new');
    if (document.getElementById('steps-list').children.length === 0) {
        stepsError.textContent = 'Добавьте хотя бы один шаг';
        allValid = false;
    } else {
        stepsError.textContent = '';   // очищаем, если шаги есть
    }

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
        if (item.input === 'recipe-time') {
            checkDifficultyTime();
        }
        updateSubmitButton();
    });

    input.addEventListener('blur', () => {
        checkField(item);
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