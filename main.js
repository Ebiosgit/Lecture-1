const lottoNumbersDiv = document.getElementById('lotto-numbers');
const generateBtn = document.getElementById('generate-btn');
const themeToggle = document.getElementById('theme-toggle');

function generateLottoNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }
    return Array.from(numbers).sort((a, b) => a - b);
}

function getNumberColor(number) {
    if (number <= 10) return 'linear-gradient(135deg, #ff6b6b, #ee5a5a)';
    if (number <= 20) return 'linear-gradient(135deg, #feca57, #ff9f43)';
    if (number <= 30) return 'linear-gradient(135deg, #48dbfb, #0abde3)';
    if (number <= 40) return 'linear-gradient(135deg, #1dd1a1, #10ac84)';
    return 'linear-gradient(135deg, #a55eea, #8854d0)';
}

function displayNumbers(numbersArray) {
    lottoNumbersDiv.innerHTML = '';
    let delay = 0;

    for (let i = 0; i < numbersArray.length; i++) {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('lotto-row');

        const labelDiv = document.createElement('div');
        labelDiv.classList.add('row-label');
        labelDiv.textContent = String.fromCharCode(65 + i);
        rowDiv.appendChild(labelDiv);

        const numbersContainer = document.createElement('div');
        numbersContainer.classList.add('numbers-container');

        for (let j = 0; j < numbersArray[i].length; j++) {
            const number = numbersArray[i][j];
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('number');
            numberDiv.textContent = number;
            numberDiv.style.background = getNumberColor(number);
            numberDiv.style.opacity = '0';
            numberDiv.style.animationDelay = `${delay}ms`;
            numberDiv.classList.add('animate');
            numbersContainer.appendChild(numberDiv);
            delay += 50;
        }
        rowDiv.appendChild(numbersContainer);
        lottoNumbersDiv.appendChild(rowDiv);
    }
}

function handleGenerateClick() {
    const allNumbers = [];
    for (let i = 0; i < 5; i++) {
        allNumbers.push(generateLottoNumbers());
    }
    displayNumbers(allNumbers);
}

generateBtn.addEventListener('click', handleGenerateClick);

// Theme toggle functionality
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

function loadTheme() {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true') {
        document.body.classList.add('dark-mode');
    }
}

themeToggle.addEventListener('click', toggleTheme);

// Load saved theme
loadTheme();

// Initial generation
handleGenerateClick();
