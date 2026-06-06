// Global State Tracker Variables
let currentCalculation = "0";
let isNewEquationStart = true;

// ================= CORES TAB NAVIGATION =================
function switchMode(mode) {
    const calcTab = document.getElementById('calc-tab');
    const convTab = document.getElementById('conv-tab');
    const calcView = document.getElementById('calculator-view');
    const convView = document.getElementById('converter-view');

    if (mode === 'calc') {
        calcTab.classList.add('active');
        convTab.classList.remove('active');
        calcView.classList.remove('hidden');
        convView.classList.add('hidden');
    } else {
        calcTab.classList.remove('active');
        convTab.classList.add('active');
        calcView.classList.add('hidden');
        convView.classList.remove('hidden');
        runConversion(); // Auto-calculate standard value on open
    }
}

// ================= CALCULATOR FUNCTION ENGINE =================
const screen = document.getElementById('calc-screen');

function pressNum(number) {
    if (isNewEquationStart === true) {
        if (number === '.') {
            currentCalculation = "0.";
        } else {
            currentCalculation = number;
        }
        isNewEquationStart = false;
    } else {
        // Prevent typing multiple decimals in a single input run
        if (number === '.' && currentCalculation.includes('.')) {
            return;
        }
        currentCalculation = currentCalculation + number;
    }
    screen.value = currentCalculation;
}

function pressOp(operator) {
    // If the screen isn't fresh, append operator logic seamlessly
    isNewEquationStart = false;
    currentCalculation = currentCalculation + operator;
    screen.value = currentCalculation;
}

function clearCalc() {
    currentCalculation = "0";
    isNewEquationStart = true;
    screen.value = currentCalculation;
}

function backspaceCalc() {
    if (currentCalculation.length > 1) {
        currentCalculation = currentCalculation.slice(0, -1);
    } else {
        currentCalculation = "0";
        isNewEquationStart = true;
    }
    screen.value = currentCalculation;
}

function calculateResult() {
    try {
        // Evaluate the text mathematics equation string safely 
        let finalOutput = Function(`"use strict"; return (${currentCalculation})`)();
        
        // Handle float rounding issues (e.g., 0.1 + 0.2)
        currentCalculation = String(Number(finalOutput.toFixed(6)));
        screen.value = currentCalculation;
        isNewEquationStart = true;
    } catch (error) {
        screen.value = "Error";
        currentCalculation = "0";
        isNewEquationStart = true;
    }
}

// ================= CONVERTER FUNCTION ENGINE =================
function updateConverterUnits() {
    const modeType = document.getElementById('converter-type').value;
    const fromLabel = document.getElementById('from-unit-label');
    const toLabel = document.getElementById('to-unit-label');

    if (modeType === "length") {
        fromLabel.innerText = "Meters";
        toLabel.innerText = "Feet";
    } else if (modeType === "weight") {
        fromLabel.innerText = "Kilograms";
        toLabel.innerText = "Pounds";
    } else if (modeType === "temp") {
        fromLabel.innerText = "Celsius";
        toLabel.innerText = "Fahrenheit";
    }
    runConversion();
}

function runConversion() {
    const modeType = document.getElementById('converter-type').value;
    const fromValue = Number(document.getElementById('from-value').value);
    const toInput = document.getElementById('to-value');

    // If input is empty, clear target output box and exit
    if (document.getElementById('from-value').value === "") {
        toInput.value = "";
        return;
    }

    let result = 0;

    if (modeType === "length") {
        // 1 Meter = 3.28084 Feet
        result = fromValue * 3.28084;
    } else if (modeType === "weight") {
        // 1 Kilogram = 2.20462 Pounds
        result = fromValue * 2.20462;
    } else if (modeType === "temp") {
        // (C * 9/5) + 32 = F
        result = (fromValue * 9 / 5) + 32;
    }

    // Clean up rounding decimals to 4 points maximum
    toInput.value = Number(result.toFixed(4));
}