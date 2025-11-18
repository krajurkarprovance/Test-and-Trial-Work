// Entry point (ES module) — initialize after DOM ready to avoid missing elements

function formatResult(value) {
  return Number.isFinite(value) ? String(value) : 'NaN';
}

function init() {
  const app = document.getElementById('app');
  const msg = document.getElementById('msg');
  if (app && msg) msg.textContent = 'App ready — using ES modules';

  // Calculator elements
  const inputA = document.getElementById('a');
  const inputB = document.getElementById('b');
  const op = document.getElementById('op');
  const calcBtn = document.getElementById('calc');
  const resetBtn = document.getElementById('reset');
  const resultEl = document.getElementById('result');

  if (!inputA || !inputB || !op || !calcBtn || !resetBtn || !resultEl) {
    // If any required element is missing, don't attach handlers
    return;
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
      resultEl.textContent = 'Result: —';
    }
  };

  inputA.addEventListener('input', tryAutoCompute);
  inputB.addEventListener('input', tryAutoCompute);
  op.addEventListener('change', () => { if (inputsReady()) compute(); });

  calcBtn.addEventListener('click', compute);
  resetBtn.addEventListener('click', resetCalc);

  function onInputKey(e) {
    if (e.key === 'Enter') {
      if (inputsReady()) {
        compute();
      } else {
        if (e.target === inputA) inputB.focus();
      }
      e.preventDefault();
    }
  }

  inputA.addEventListener('keydown', onInputKey);
  inputB.addEventListener('keydown', onInputKey);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Example export for other modules
export function greeting(name) {
  return `Hello, ${name}`;
}
