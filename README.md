# Milestone 5 — Four-operation calculator

## Run the calculator
1. Extract this ZIP file.
2. Open `index.html` in a modern web browser.
3. Enter a value in both number fields.
4. Click Add, Subtract, Multiply or Divide. The result or a helpful error message appears below the buttons.

No installation or server is required.

## Required functionality
- Reads two values from number inputs.
- Implements separate `add`, `subtract`, `multiply` and `divide` functions.
- Uses a `switch` statement to select the operation.
- Checks for blank and non-finite input before calculating.
- Prevents division by zero and displays a useful message.
- Does not use `eval()`.

## Five test examples
| Test | First number | Second number | Operation | Expected result |
|---|---:|---:|---|---|
| 1 | 12 | 8 | Add | 20 |
| 2 | 12 | 8 | Subtract | 4 |
| 3 | 6 | 7 | Multiply | 42 |
| 4 | 20 | 4 | Divide | 5 |
| 5 | 10 | 0 | Divide | Error: Cannot divide by zero |

Additional input check: leave either input blank and click an operation. The app displays: "Please enter both numbers before calculating."

## What I changed
I completed the JavaScript TODO by adding four separate arithmetic functions, a `calculate()` function with a switch statement, input validation, and a division-by-zero check. I also improved the labels and styling while keeping the starter page structure.

## What I learned
I learned how to read values from HTML number inputs, convert them into JavaScript numbers, use functions and a switch statement to select an operation, and validate input before performing a calculation.
