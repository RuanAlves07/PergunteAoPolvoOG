const optionsContainer = document.getElementById('optionsContainer');
const addOptionBtn = document.getElementById('addOptionBtn');
const startBtn = document.getElementById('startBtn');
const aquarium = document.getElementById('aquarium');
const result = document.getElementById('result');
const boxesContainer = document.getElementById('boxesContainer');
const octopus = document.getElementById('octopus');
const decisionText = document.getElementById('decisionText');
const resetBtn = document.getElementById('resetBtn');

let options = [];
let selectedIndex = -1;
let optionCount = 0;

addOptionBtn.addEventListener('click', addOptionField);
startBtn.addEventListener('click', initializeGame);
resetBtn.addEventListener('click', resetGame);

function addOptionField() {
    optionCount++;
    const group = document.createElement('div');
    group.className = 'option-input-group';
    group.dataset.optionId = optionCount;
    
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = `Opção ${optionCount}`;
    input.className = 'option-input';
    
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', () => group.remove());
    
    group.appendChild(input);
    group.appendChild(deleteBtn);
    optionsContainer.appendChild(group);
    input.focus();
}

function initializeGame() {
    const inputElements = document.querySelectorAll('.option-input');
    options = Array.from(inputElements)
        .map(input => input.value.trim())
        .filter(val => val.length > 0);
    
    if (options.length < 2) {
        alert('Por favor, adicione pelo menos 2 opções!');
        return;
    }
    
    createBoxes();
    document.querySelector('.input-section').style.display = 'none';
    aquarium.style.display = 'block';
    
    setTimeout(makeDecision, 1500);
}

function createBoxes() {
    boxesContainer.innerHTML = '';
    options.forEach((option, index) => {
        const box = document.createElement('div');
        box.className = 'decision-box';
        box.textContent = option;
        box.dataset.index = index;
        boxesContainer.appendChild(box);
    });
}

function makeDecision() {
    selectedIndex = Math.floor(Math.random() * options.length);
    const targetBox = document.querySelector(`[data-index="${selectedIndex}"]`);
    const aquariumRect = aquarium.getBoundingClientRect();
    const boxesRect = boxesContainer.getBoundingClientRect();
    
    const boxRect = targetBox.getBoundingClientRect();
    const targetX = boxRect.left - aquariumRect.left + boxRect.width / 2 - 40;
    
    octopus.style.animation = 'none';
    octopus.classList.add('swimming');
    octopus.style.left = targetX + 'px';
    
    setTimeout(() => {
        targetBox.classList.add('target');
        decisionText.textContent = options[selectedIndex];
        aquarium.style.display = 'none';
        result.style.display = 'block';
    }, 2000);
}

function resetGame() {
    result.style.display = 'none';
    document.querySelector('.input-section').style.display = 'block';
    optionsContainer.innerHTML = '';
    optionCount = 0;
    
    octopus.classList.remove('swimming');
    octopus.style.left = '50px';
    octopus.style.animation = 'float 3s ease-in-out infinite';
    boxesContainer.innerHTML = '';
    options = [];
    selectedIndex = -1;
    
    addOptionField();
    addOptionField();
    addOptionField();
}

addOptionField();
addOptionField();
addOptionField();
