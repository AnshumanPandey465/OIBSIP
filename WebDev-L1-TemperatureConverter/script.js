/**
 * Temperature Converter Logic
 * Oasis Infobyte (OIBSIP) - Web Development Level 1, Task 3
 * Supports Celsius, Fahrenheit, and Kelvin with real-time validation,
 * absolute zero checks, identical-unit handling, and 2-decimal rounding.
 */

(function () {
  "use strict";

  // Absolute zero minimum allowed values per unit
  const ABSOLUTE_ZERO = {
    C: -273.15,
    F: -459.67,
    K: 0
  };

  // Human-readable unit names and display labels
  const UNIT_META = {
    C: { name: "Celsius", symbol: "°C" },
    F: { name: "Fahrenheit", symbol: "°F" },
    K: { name: "Kelvin", symbol: "K" }
  };

  // Matches valid signed integers or decimals (e.g. "25", "-40", "36.6", ".5", "+12.3")
  const NUMERIC_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

  // DOM element references
  const form = document.getElementById("converter-form");
  const tempInput = document.getElementById("temperature-input");
  const fromUnitSelect = document.getElementById("from-unit");
  const toUnitSelect = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const resetBtn = document.getElementById("reset-btn");
  const errorBox = document.getElementById("error-message");
  const errorText = document.getElementById("error-text");
  const resultPanel = document.getElementById("result-panel");
  const resultLabel = document.getElementById("result-label");
  const resultValue = document.getElementById("result-value");
  const resultFormula = document.getElementById("result-formula");

  /**
   * Rounds a floating-point number to at most 2 decimal places
   * without trailing zeros or negative zero (-0).
   */
  function formatNumber(value) {
    const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
    const normalized = Object.is(rounded, -0) ? 0 : rounded;
    return String(normalized);
  }

  /**
   * Formats a number with its unit symbol ("°C", "°F", or "K").
   * Kelvin uses a space before "K" by standard scientific convention.
   */
  function formatWithUnit(value, unit) {
    const formatted = formatNumber(value);
    return unit === "K" ? formatted + " K" : formatted + UNIT_META[unit].symbol;
  }

  /**
   * Validates raw text input against numeric format and absolute zero.
   * Returns an object: { valid, value, message }.
   */
  function validateTemperature(rawValue, unit, allowEmpty) {
    const trimmed = rawValue.trim();

    if (trimmed === "") {
      if (allowEmpty) {
        return { valid: false, empty: true, message: "" };
      }
      return {
        valid: false,
        empty: true,
        message: "Please enter a temperature value to convert."
      };
    }

    if (!NUMERIC_PATTERN.test(trimmed)) {
      return {
        valid: false,
        empty: false,
        message: "Please enter a valid number (for example: 25, -40, or 36.6)."
      };
    }

    const numericValue = Number(trimmed);
    if (!Number.isFinite(numericValue)) {
      return {
        valid: false,
        empty: false,
        message: "The entered number is outside the supported range."
      };
    }

    const minAllowed = ABSOLUTE_ZERO[unit];
    if (numericValue < minAllowed) {
      const unitDisplay = unit === "K" ? minAllowed + " K" : minAllowed + UNIT_META[unit].symbol;
      return {
        valid: false,
        empty: false,
        message:
          UNIT_META[unit].name +
          " temperature cannot be below absolute zero (" +
          unitDisplay +
          ")."
      };
    }

    return { valid: true, value: numericValue, message: "" };
  }

  /**
   * Converts a validated numeric temperature directly using exact formulas
   * without rounding intermediate values.
   */
  function convertTemperature(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) {
      return {
        result: value,
        formula: "Same unit selected (" + UNIT_META[fromUnit].name + " → " + UNIT_META[toUnit].name + ")"
      };
    }

    const pair = fromUnit + "->" + toUnit;
    let result;
    let formula;

    switch (pair) {
      case "C->F":
        result = (value * 9) / 5 + 32;
        formula = "(" + formatNumber(value) + " × 9/5) + 32 = " + formatWithUnit(result, "F");
        break;
      case "F->C":
        result = ((value - 32) * 5) / 9;
        formula = "(" + formatNumber(value) + " − 32) × 5/9 = " + formatWithUnit(result, "C");
        break;
      case "C->K":
        result = value + 273.15;
        formula = formatNumber(value) + " + 273.15 = " + formatWithUnit(result, "K");
        break;
      case "K->C":
        result = value - 273.15;
        formula = formatNumber(value) + " − 273.15 = " + formatWithUnit(result, "C");
        break;
      case "F->K":
        result = ((value - 32) * 5) / 9 + 273.15;
        formula = "(" + formatNumber(value) + " − 32) × 5/9 + 273.15 = " + formatWithUnit(result, "K");
        break;
      case "K->F":
        result = ((value - 273.15) * 9) / 5 + 32;
        formula = "(" + formatNumber(value) + " − 273.15) × 9/5 + 32 = " + formatWithUnit(result, "F");
        break;
      default:
        result = value;
        formula = "";
    }

    return { result: result, formula: formula };
  }

  function showError(message) {
    errorText.textContent = message;
    errorBox.hidden = false;
    tempInput.classList.add("has-error");
    tempInput.setAttribute("aria-invalid", "true");
  }

  function clearError() {
    errorText.textContent = "";
    errorBox.hidden = true;
    tempInput.classList.remove("has-error");
    tempInput.removeAttribute("aria-invalid");
  }

  function clearResult() {
    resultPanel.classList.add("is-empty");
    resultLabel.textContent = "Converted Temperature";
    resultValue.textContent = "—";
    resultFormula.textContent = "Enter a temperature above and click Convert.";
  }

  function renderResult(inputValue, fromUnit, convertedValue, toUnit, formula) {
    resultPanel.classList.remove("is-empty");
    resultLabel.textContent =
      UNIT_META[fromUnit].name + " to " + UNIT_META[toUnit].name;
    resultValue.textContent = formatWithUnit(convertedValue, toUnit);
    resultFormula.textContent =
      formatWithUnit(inputValue, fromUnit) + " = " + formatWithUnit(convertedValue, toUnit) +
      "  ·  " + formula;
  }

  /**
   * Executes validation and renders conversion output on form submission.
   */
  function handleConvert(event) {
    event.preventDefault();

    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;
    const validation = validateTemperature(tempInput.value, fromUnit, false);

    if (!validation.valid) {
      showError(validation.message);
      clearResult();
      tempInput.focus();
      return;
    }

    clearError();
    const conversion = convertTemperature(validation.value, fromUnit, toUnit);
    renderResult(validation.value, fromUnit, conversion.result, toUnit, conversion.formula);
  }

  /**
   * Real-time validation as the user types or changes the input unit.
   * Avoids showing an error when the field is intentionally cleared.
   */
  function handleRealtimeValidation() {
    const fromUnit = fromUnitSelect.value;
    const validation = validateTemperature(tempInput.value, fromUnit, true);

    if (validation.empty) {
      clearError();
      clearResult();
      return;
    }

    if (!validation.valid) {
      showError(validation.message);
      clearResult();
      return;
    }

    clearError();
  }

  /**
   * Swaps input and output units and re-validates/converts if a result is active.
   */
  function handleSwapUnits() {
    const previousFrom = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = previousFrom;

    if (tempInput.value.trim() !== "") {
      const validation = validateTemperature(tempInput.value, fromUnitSelect.value, false);
      if (!validation.valid) {
        showError(validation.message);
        clearResult();
      } else {
        clearError();
        const conversion = convertTemperature(
          validation.value,
          fromUnitSelect.value,
          toUnitSelect.value
        );
        renderResult(
          validation.value,
          fromUnitSelect.value,
          conversion.result,
          toUnitSelect.value,
          conversion.formula
        );
      }
    }
  }

  /**
   * Clears input, error state, and conversion result back to initial state.
   */
  function handleReset() {
    tempInput.value = "";
    fromUnitSelect.value = "C";
    toUnitSelect.value = "F";
    clearError();
    clearResult();
    tempInput.focus();
  }

  // Event listeners
  form.addEventListener("submit", handleConvert);
  tempInput.addEventListener("input", handleRealtimeValidation);
  fromUnitSelect.addEventListener("change", function () {
    if (tempInput.value.trim() !== "") {
      handleRealtimeValidation();
    }
  });
  toUnitSelect.addEventListener("change", function () {
    if (!resultPanel.classList.contains("is-empty") && tempInput.value.trim() !== "") {
      const validation = validateTemperature(tempInput.value, fromUnitSelect.value, true);
      if (validation.valid) {
        const conversion = convertTemperature(
          validation.value,
          fromUnitSelect.value,
          toUnitSelect.value
        );
        renderResult(
          validation.value,
          fromUnitSelect.value,
          conversion.result,
          toUnitSelect.value,
          conversion.formula
        );
      }
    }
  });
  swapBtn.addEventListener("click", handleSwapUnits);
  resetBtn.addEventListener("click", handleReset);
})();
