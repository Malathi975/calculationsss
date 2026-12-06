const firstInput = document.getElementById('a');
const secondInput = document.getElementById('b');
const resultElement = document.getElementById('result');

// Separate functions for the four calculator operations.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero. Please enter a non-zero second number.');
  }
  return a / b;
}

function calculate(operation, a, b) {
  switch (operation) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
      return multiply(a, b);
    case '/':
      return divide(a, b);
    default:
      throw new Error('Please choose a valid operation.');
  }
}

document.getElementById('operations').addEventListener('click', (event) => {
  const operation = event.target.dataset.op;
  if (!operation) return;

  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  // Check empty fields before converting: Number('') would otherwise become 0.
  if (firstValue === '' || secondValue === '') {
    resultElement.textContent = 'Please enter both numbers before calculating.';
    return;
  }

  const a = Number(firstValue);
  const b = Number(secondValue);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    resultElement.textContent = 'Invalid input. Please enter valid numbers.';
    return;
  }

  try {
    const answer = calculate(operation, a, b);
    resultElement.textContent = `Result: ${answer}`;
  } catch (error) {
    resultElement.textContent = error.message;
  }
});
