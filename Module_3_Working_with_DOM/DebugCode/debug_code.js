function performOperation() {
  // Keep the raw text so a character string can be inspected before it is converted.
  let raw1 = document.getElementById("input1").value;
  let raw2 = document.getElementById("input2").value;

  let result = calculate(raw1, raw2);
  displayResult(result);
}

function calculate(raw1, raw2) {
  // One assigned character value. At the pause, Scope shows this as a string.
  let characterValue = "abc";

  // Pause here, then step forward. Addition runs first, then multiplication, then division.
  debugger;

  let a = toOperand(raw1);
  let b = toOperand(raw2);

  let addition = a + b;
  let multiplication = a * b;
  let division = typeof b === "number" && b === 0 ? "Cannot divide by zero" : a / b;

  // Same three operations using the character value, so the debugger shows concatenation and NaN.
  let characterAddition = characterValue + b;
  let characterMultiplication = characterValue * b;
  let characterDivision =
    typeof b === "number" && b === 0 ? "Cannot divide by zero" : characterValue / b;

  return {
    a,
    b,
    characterValue,
    addition,
    multiplication,
    division,
    characterAddition,
    characterMultiplication,
    characterDivision,
  };
}

function toOperand(value) {
  if (value.trim() === "") {
    return NaN;
  }

  let asNumber = Number(value);
  // Letters stay a string. Numeric text becomes a number.
  if (Number.isNaN(asNumber)) {
    return value;
  }

  return asNumber;
}

function displayResult(result) {
  const resultElement = document.getElementById("result");
  resultElement.textContent = [
    `Value 1: ${formatValue(result.a)}`,
    `Value 2: ${formatValue(result.b)}`,
    `Addition: ${formatValue(result.addition)}`,
    `Multiplication: ${formatValue(result.multiplication)}`,
    `Division: ${formatValue(result.division)}`,
    ``,
    `Character value: ${formatValue(result.characterValue)}`,
    `Character addition: ${formatValue(result.characterAddition)}`,
    `Character multiplication: ${formatValue(result.characterMultiplication)}`,
    `Character division: ${formatValue(result.characterDivision)}`,
  ].join("\n");
}

function formatValue(value) {
  if (typeof value === "string") {
    return `"${value}" (string)`;
  }
  if (typeof value === "number" && Number.isNaN(value)) {
    return "NaN";
  }
  if (typeof value === "number") {
    return `${value} (number)`;
  }
  return String(value);
}
