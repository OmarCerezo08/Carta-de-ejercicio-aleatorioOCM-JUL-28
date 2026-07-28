window.onload = function() {
    // Modelos de datos estáticos
    const suitsClasses = ["heart", "diamond", "spade", "club"];
    const cardValues = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
    
    // Captura de Nodos del DOM
    const cardEl = document.getElementById("pokerCard");
    const numberEl = cardEl.querySelector(".number");
    const generateBtn = document.getElementById("generateBtn");
    const widthInput = document.getElementById("widthInput");
    const heightInput = document.getElementById("heightInput");
    const timerText = document.getElementById("timerText");

    let countdown = 10;
    let timerInterval;

    // --- ALGORITMO PRINCIPAL ---
    function generateRandomCard() {
        countdown = 10;
        updateTimerDisplay();

        const randomSuitIndex = Math.floor(Math.random() * suitsClasses.length);
        const randomValueIndex = Math.floor(Math.random() * cardValues.length);

        const chosenClass = suitsClasses[randomSuitIndex];
        const chosenValue = cardValues[randomValueIndex];

        suitsClasses.forEach(cls => cardEl.classList.remove(cls));
        cardEl.classList.add(chosenClass);
        numberEl.innerHTML = chosenValue;
    }

    // --- LOGICA REQUERIMIENTOS EXTRA 😎 ---
    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            countdown--;
            updateTimerDisplay();
            if (countdown <= 0) {
                generateRandomCard();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        timerText.innerHTML = `Siguiente carta en: ${countdown}s`;
    }

    function updateDimensions() {
        const widthVal = widthInput.value || 250;
        const heightVal = heightInput.value || 380;
        cardEl.style.width = `${widthVal}px`;
        cardEl.style.height = `${heightVal}px`;
        numberEl.style.fontSize = `${heightVal * 0.21}px`; 
    }

    // --- ASIGNACIÓN DE ESCUCHADORES DE EVENTOS (LISTENERS) ---
    generateBtn.addEventListener("click", generateRandomCard);
    widthInput.addEventListener("input", updateDimensions);
    heightInput.addEventListener("input", updateDimensions);

    // --- INICIALIZACIÓN DE LA APP ---
    generateRandomCard();
    updateDimensions();
    startTimer();
};

