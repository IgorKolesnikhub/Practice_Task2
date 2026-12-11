// Получаем нужные элементы со страницы
let resultBox = document.getElementById('result');
let plusBtn = document.getElementById('plus');
let minusBtn = document.getElementById('minus');
let warningBox = document.getElementById('warning');

// Переменная для хранения текущего значения
let count = 0;

// Функция, которая обновляет интерфейс в зависимости от значения count
function updateView() {
    // 1. Обновляем текст в окошке результата
    resultBox.textContent = count;

    // 2. Меняем цвет фона окошка
    if (count > 0) {
        resultBox.style.backgroundColor = 'yellow';
    } else if (count < 0) {
        resultBox.style.backgroundColor = 'green';
    } else {
        resultBox.style.backgroundColor = 'red';
    }

    // 3. Блокируем кнопки при достижении лимитов (10 и -10)
    if (count >= 10) {
        plusBtn.disabled = true;
    } else {
        plusBtn.disabled = false;
    }

    if (count <= -10) {
        minusBtn.disabled = true;
    } else {
        minusBtn.disabled = false;
    }

    // 4. Выводим предупреждение, если достигнут экстремум
    if (count === 10 || count === -10) {
        warningBox.textContent = 'вы достигли экстремального значения';
    } else {
        warningBox.textContent = '';
    }
}


plusBtn.addEventListener('click', function() {
    count++;
    updateView();
});

minusBtn.addEventListener('click', function() {
    count--;
    updateView();
});

updateView();
