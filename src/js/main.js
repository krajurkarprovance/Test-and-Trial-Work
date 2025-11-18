// Entry point (ES module)

const app = document.getElementById('app');
const msg = document.getElementById('msg');

msg.textContent = 'App ready — using ES modules';

// Calculator elements
const inputA = document.getElementById('a');
const inputB = document.getElementById('b');
const op = document.getElementById('op');
const calcBtn = document.getElementById('calc');
const resetBtn = document.getElementById('reset');
const resultEl = document.getElementById('result');

function formatResult(value) {
  return Number.isFinite(value) ? String(value) : 'NaN';
}

function compute() {
  const a = parseFloat(inputA.value);
  const b = parseFloat(inputB.value);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    resultEl.textContent = 'Result: Please enter valid numbers.';
    return;
  }

  let res;
  switch (op.value) {
    case 'add':
      res = a + b;
      break;
    case 'subtract':
      res = a - b;
      break;
    case 'multiply':
      res = a * b;
      break;
    case 'divide':
      res = b === 0 ? Infinity : a / b;
      break;
    default:
      res = NaN;
  }

  if (!Number.isFinite(res)) {
    resultEl.textContent = 'Result: Error (e.g. division by zero)';
  } else {
    resultEl.textContent = `Result: ${formatResult(res)}`;
  }
}

function resetCalc() {
  inputA.value = '';
  inputB.value = '';
  op.value = 'add';
  resultEl.textContent = 'Result: —';
}

// Auto-calculate once both parameters are captured and valid
function inputsReady() {
  const aVal = inputA.value.trim();
  const bVal = inputB.value.trim();
  if (aVal === '' || bVal === '') return false;
  return !Number.isNaN(parseFloat(aVal)) && !Number.isNaN(parseFloat(bVal));
}

const tryAutoCompute = () => {
  if (inputsReady()) {
    compute();
  } else {
    // keep the UI clean until both values provided
    resultEl.textContent = 'Result: —';
  }
};

inputA.addEventListener('input', tryAutoCompute);
inputB.addEventListener('input', tryAutoCompute);
op.addEventListener('change', () => { if (inputsReady()) compute(); });

calcBtn.addEventListener('click', compute);
resetBtn.addEventListener('click', resetCalc);

// Trigger calculate on Enter key in either input.
function onInputKey(e) {
  if (e.key === 'Enter') {
    // If both inputs are ready, compute immediately.
    if (inputsReady()) {
      compute();
    } else {
      // If pressed Enter in the first input, move focus to second input
      // otherwise, do nothing (user likely needs to finish entering).
      if (e.target === inputA) {
        inputB.focus();
      }
    }
    e.preventDefault();
  }
}

inputA.addEventListener('keydown', onInputKey);
inputB.addEventListener('keydown', onInputKey);

// Example export for other modules
export function greeting(name) {
  return `Hello, ${name}`;
}
