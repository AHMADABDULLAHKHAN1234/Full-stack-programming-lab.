document.getElementById('calculateBtn').addEventListener('click', function() {
    // 1. Get Values
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operator').value;
    const display = document.getElementById('resultValue');
    const box = document.getElementById('resultBox');

    // 2. Validation: Check if inputs are numbers
    if (isNaN(n1) || isNaN(n2)) {
        display.textContent = "Enter numbers!";
        return;
    }

    let result;

    // 3. Calculation Logic
    switch (op) {
        case 'add':      result = n1 + n2; break;
        case 'subtract': result = n1 - n2; break;
        case 'multiply': result = n1 * n2; break;
        case 'divide': 
            if (n2 === 0) {
                display.textContent = "Cannot divide by 0";
                box.className = "result-display neutral";
                return;
            }
            result = n1 / n2; 
            break;
    }

    // 4. Update DOM
    display.textContent = result.toFixed(2).replace(/\.00$/, '');

    // 5. Bonus: Change background based on value
    box.className = "result-display"; // Reset
    if (result > 0) {
        box.classList.add('positive');
    } else if (result < 0) {
        box.classList.add('negative');
    } else {
        box.classList.add('neutral');
    }
});