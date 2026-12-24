# Temperature Converter

## Internship Information

- **Program:** Oasis Infobyte Internship Program (OIBSIP)
- **Domain:** Web Development and Designing
- **Level & Task:** Level 1 — Task 3 (Temperature Converter Website)

## Project Description

A clean, weather-inspired temperature converter web application that converts accurately between **Celsius (°C)**, **Fahrenheit (°F)**, and **Kelvin (K)**. Built with HTML5, CSS3, and Vanilla JavaScript featuring real-time input validation and absolute zero enforcement.

## Features

- Numeric temperature input supporting negative values and decimals.
- Separate **From Unit** and **To Unit** dropdown menus (`Celsius`, `Fahrenheit`, `Kelvin`) plus a quick unit-swap button.
- Exact conversion formulas without intermediate rounding.
- Results rounded cleanly to a maximum of 2 decimal places (avoiding `-0`).
- Handles conversions between identical units accurately.
- Real-time input validation with user-friendly inline error messages for empty, non-numeric, out-of-range, or below-absolute-zero values:
  - Celsius minimum: `−273.15°C`
  - Fahrenheit minimum: `−459.67°F`
  - Kelvin minimum: `0 K`
- Formula breakdown displayed alongside each converted result.
- **Reset** button to clear input, error messages, units, and result state.
- Centered, weather-inspired blue and white responsive interface with thermometer badge and temperature reference points.

## Conversion Formulas

- Celsius → Fahrenheit: `F = (C × 9/5) + 32`
- Fahrenheit → Celsius: `C = (F − 32) × 5/9`
- Celsius → Kelvin: `K = C + 273.15`
- Kelvin → Celsius: `C = K − 273.15`
- Fahrenheit → Kelvin: `K = (F − 32) × 5/9 + 273.15`
- Kelvin → Fahrenheit: `F = (K − 273.15) × 9/5 + 32`

## Technologies Used

- HTML5 (Semantic markup & ARIA live regions)
- CSS3 (Custom Properties, Flexbox, CSS Grid, subtle gradients)
- Vanilla JavaScript (Validation, exact math conversion, DOM updates)
- Google Fonts (`Plus Jakarta Sans`, `Inter`)
- Inline SVG icons

## Folder Structure

```text
WebDev-L1-TemperatureConverter/
├── assets/
│   └── favicon.svg
├── index.html
├── README.md
├── script.js
└── style.css
```

## How to Run the Project

1. Open the `WebDev-L1-TemperatureConverter` folder.
2. Double-click `index.html` to launch directly in your browser, or run:
   ```bash
   python3 -m http.server 8003
   ```
3. Visit `http://localhost:8003` in your browser.

## Screenshots

- *Desktop Preview (1440px):* `<!-- Placeholder: add screenshot here -->`
- *Tablet Preview (768px):* `<!-- Placeholder: add screenshot here -->`
- *Mobile Preview (375px):* `<!-- Placeholder: add screenshot here -->`

## Author

**Anshuman Pandey**
