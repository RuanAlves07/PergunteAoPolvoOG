const optionsContainer = document.getElementById('optionsContainer');
const addOptionBtn = document.getElementById('addOptionBtn');
const startBtn = document.getElementById('startBtn');
const aquarium = document.getElementById('aquarium');
const result = document.getElementById('result');
const boxesContainer = document.getElementById('boxesContainer');
const octopus = document.getElementById('octopus');
const octopusFollower = document.getElementById('octopusFollower');
const decisionText = document.getElementById('decisionText');
const resetBtn = document.getElementById('resetBtn');
const loadingText = document.getElementById('loadingText');

let options = [];
let selectedIndex = -1;
let optionCount = 0;
let isGameActive = false;

// Seguir o mouse
document.addEventListener('mousemove', (e) => {
    if (isGameActive) return;
    
    const x = e.clientX - 30;
    const y = e.clientY - 37;
    
    octopusFollower.style.left = x + 'px';
    octopusFollower.style.top = y + 'px';
    
    const angle = Math.atan2(e.clientY - window.innerHeight / 2, e.clientX - window.innerWidth / 2) * 180 / Math.PI;
    octopusFollower.style.transform = `rotate(${angle + 90}deg)`;
});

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
    
    isGameActive = true;
    octopusFollower.classList.add('active');
    document.querySelector('.input-section').style.display = 'none';
    aquarium.style.display = 'block';
    
    createBoxes();
    revealBoxesGradually();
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

function revealBoxesGradually() {
    const boxes = document.querySelectorAll('.decision-box');
    const delayPerBox = 800;
    
    boxes.forEach((box, index) => {
        setTimeout(() => {
            box.style.animationDelay = '0s';
        }, index * delayPerBox);
    });
    
    const totalTime = (boxes.length - 1) * delayPerBox + 1000;
    
    setTimeout(makeDecision, totalTime);
}

function makeDecision() {
    selectedIndex = Math.floor(Math.random() * options.length);
    const targetBox = document.querySelector(`[data-index="${selectedIndex}"]`);
    const aquariumRect = aquarium.getBoundingClientRect();
    const boxRect = targetBox.getBoundingClientRect();
    
    const targetX = boxRect.left - aquariumRect.left + boxRect.width / 2 - 40;
    
    octopus.style.animation = 'none';
    octopus.classList.add('swimming');
    octopus.style.left = targetX + 'px';
    
    setTimeout(() => {
        targetBox.classList.add('target');
        loadingText.style.display = 'none';
        decisionText.textContent = options[selectedIndex];
        aquarium.style.display = 'none';
        result.style.display = 'block';
        isGameActive = false;
        octopusFollower.classList.remove('active');
    }, 2000);
}

function resetGame() {
    result.style.display = 'none';
    document.querySelector('.input-section').style.display = 'block';
    optionsContainer.innerHTML = '';
    optionCount = 0;
    
    octopus.classList.remove('swimming');
    octopus.style.left = '-100px';
    octopus.style.animation = 'swimIntoView 3s ease-in-out forwards';
    boxesContainer.innerHTML = '';
    loadingText.style.display = 'block';
    options = [];
    selectedIndex = -1;
    isGameActive = false;
    octopusFollower.classList.remove('active');
    
    addOptionField();
    addOptionField();
    addOptionField();
}

// Inicializar com 3 campos
addOptionField();
addOptionField();
addOptionField();
