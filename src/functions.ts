// ==========================================
// TYPESCRIPT FUNCTIONS EXPLAINED
// ==========================================

console.log("=== 1. FUNCTIONS IN TYPESCRIPT ===\n");

// 1. Basic Function with Type Annotations
// In TS, you specify the type for each parameter and the return type of the function.
function greet(name: string): string {
  return `Hello, ${name}!`;
}

console.log(greet("Alice"));

// 2. Optional Parameters (?) and Default Parameters
// Add ? to make a parameter optional. Optional parameters must come AFTER required parameters.
function welcomeUser(name: string, title?: string): string {
  if (title) {
    return `Welcome, ${title} ${name}`;
  }
  return `Welcome, ${name}`;
}

// Default parameters automatically make the parameter optional and specify a default value.
function multiply(a: number, b: number = 10): number {
  return a * b;
}

console.log(welcomeUser("Bob"));
console.log(welcomeUser("Charlie", "Dr."));
console.log(`Multiply 5 * default: ${multiply(5)}`);
console.log(`Multiply 5 * 3: ${multiply(5, 3)}`);

// 3. Arrow Functions & Function Type Signatures
// You can define reusable function types using `type` or `interface`.
type BinaryMathOp = (x: number, y: number) => number;

const add: BinaryMathOp = (x, y) => x + y;
const subtract: BinaryMathOp = (x, y) => x - y;

console.log(`Add 10 + 5: ${add(10, 5)}`);
console.log(`Subtract 10 - 5: ${subtract(10, 5)}`);

// 4. Rest Parameters (...args)
// Rest parameters allow a function to accept any number of arguments as an array.
function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(`Sum of [1, 2, 3, 4, 5]: ${sumAll(1, 2, 3, 4, 5)}`);

// 5. Void Return Type
// 'void' means the function does not return any value.
function logMessage(message: string): void {
  console.log(`[LOG]: ${message}`);
}

logMessage("Functions topic completed successfully!");
