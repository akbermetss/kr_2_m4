// 1) 
function extractNumbers(str) {
    return str
        .split('')
        .filter(char => !isNaN(char) && char !== ' ')
        .map(Number);
}

console.log(extractNumbers("a1fg5hj6")); // [1, 5, 6]

// 2) Рекурсия Фибоначчи с задержкой 1 сек (до 144)
function fibonacci(a = 0, b = 1) {
    if (a > 144) return;

    console.log(a);
    setTimeout(() => {
        fibonacci(b, a + b);
    }, 1000);
}

fibonacci();

// 3) Запрос на API с async/await и try/catch
async function loadProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();

        data.forEach(item => {
            console.log(item.title);
        });
    } catch (error) {
        console.error(error);
    }
}

loadProducts();

// 4) Смена цвета
document.getElementById('colors').addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
        document.body.style.backgroundColor = event.target.textContent;
    }
});

// 5) Показ / скрытие блока
const box = document.getElementById('box');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
});

// 6) Счётчик от 0 до 100 каждую миллисекунду
let count = 0;
const counter = document.getElementById('counter');

const interval = setInterval(() => {
    counter.textContent = count;
    count++;

    if (count > 100) {
        clearInterval(interval);
    }
}, 1);

// 7) GET запрос к JSON с async/await
const jsonBtn = document.getElementById('jsonBtn');

jsonBtn.addEventListener('click', async () => {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Ошибка загрузки JSON:', error);
    }
});