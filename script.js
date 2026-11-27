
const resultDisplay = document.getElementById("result");
const historyDisplay = document.getElementById("history");
const trollMode = document.getElementById("trollMode");

let expression = "";
let justCalculated = false;

function updateDisplay() {
  resultDisplay.textContent = expression || "0";
}

function addValue(value) {
  if (justCalculated) {
    if ("0123456789.".includes(value)) {
      expression = "";
    }

    justCalculated = false;
  }

  expression += value;

  updateDisplay();
}

function calculate() {
  if (!expression) return;

  try {
    // Only allow numbers and calculator operators.
    if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
      throw new Error("Invalid expression");
    }

    // Convert the expression into a mathematical result.
    const answer = Function(
      '"use strict"; return (' + expression + ')'
    )();

    if (!Number.isFinite(answer)) {
      throw new Error("Invalid result");
    }

    const realAnswer = Number(answer.toPrecision(12));

    // Save the real expression before changing the display.
    historyDisplay.textContent = expression.replaceAll("*", "×")
      .replaceAll("/", "÷") + " =";

    // Troll mode changes the displayed answer.
    let displayedAnswer = realAnswer;

    if (trollMode.checked) {
      displayedAnswer = getTrollAnswer(realAnswer);
    }

    expression = String(displayedAnswer);
    resultDisplay.textContent = expression;

    justCalculated = true;

  } catch (error) {
    resultDisplay.textContent = "Error";
    expression = "";
  }
}

function getTrollAnswer(realAnswer) {
  const trollAnswers = [
    realAnswer + 1,
    realAnswer - 1,
    realAnswer * 2,
    42,
    404
  ];

  const randomIndex = Math.floor(
    Math.random() * trollAnswers.length
  );

  return trollAnswers[randomIndex];
}

const buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {
  button.addEventListener("click", function() {

    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      expression = "";
      historyDisplay.textContent = "Ready to calculate";
      justCalculated = false;
      updateDisplay();
    }

    else if (action === "delete") {
      expression = expression.slice(0, -1);
      updateDisplay();
    }

    else if (action === "calculate") {
      calculate();
    }

    else if (value !== undefined) {
      addValue(value);
    }

  });
});
