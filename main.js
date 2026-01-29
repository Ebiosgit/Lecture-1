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
    if (number <= 10) return '#f44336'; // Red
    if (number <= 20) return '#ff9800'; // Orange
    if (number <= 30) return '#ffeb3b'; // Yellow
    if (number <= 40) return '#4caf50'; // Green
    return '#2196f3'; // Blue
}

function displayNumbers(numbersArray) {
    lottoNumbersDiv.innerHTML = '';
    for (let i = 0; i < numbersArray.length; i++) {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('lotto-row');

        const labelDiv = document.createElement('div');
        labelDiv.classList.add('row-label');
        labelDiv.textContent = String.fromCharCode(65 + i);
        rowDiv.appendChild(labelDiv);

        const numbersContainer = document.createElement('div');
        numbersContainer.classList.add('numbers-container');

        for (const number of numbersArray[i]) {
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('number');
            numberDiv.textContent = number;
            numberDiv.style.backgroundColor = getNumberColor(number);
            numbersContainer.appendChild(numberDiv);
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
