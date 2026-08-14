// ==========================================
// TYPESCRIPT ARRAYS EXPLAINED
// ==========================================

console.log("=== 2. ARRAYS IN TYPESCRIPT ===\n");

// 1. Array Declarations
// Syntax 1: type[] (Most common)
const numbers: number[] = [10, 20, 30, 40, 50];

// Syntax 2: Array<type> (Generic syntax)
const fruits: Array<string> = ["Apple", "Banana", "Cherry"];

console.log("Numbers:", numbers);
console.log("Fruits:", fruits);

// 2. Union Type Arrays
// Arrays that can contain more than one type of element
const mixedValues: (string | number | boolean)[] = ["Score", 100, true, "Pass", 95];
console.log("Mixed Values:", mixedValues);

// 3. Type-Safe Array Operations
// TypeScript knows the type of items inside high-order array methods like map/filter.
const doubledNumbers = numbers.map((num: number) => num * 2);
const longFruits = fruits.filter((fruit: string) => fruit.length > 5);

console.log("Doubled Numbers:", doubledNumbers);
console.log("Fruits with length > 5:", longFruits);

// 4. Readonly Arrays
// Readonly arrays cannot be modified (no push, pop, or index reassignment).
const readOnlyScores: readonly number[] = [98, 85, 92];
// readOnlyScores.push(100); // ❌ Error: Property 'push' does not exist on type 'readonly number[]'
console.log("Readonly Scores:", readOnlyScores);

// 5. Tuples in TypeScript
// A Tuple is a fixed-length array where each element has a fixed type at a specific index.
type HTTPResponse = [number, string]; // [statusCode, statusMessage]

const successResponse: HTTPResponse = [200, "OK"];
const notFoundResponse: HTTPResponse = [404, "Not Found"];

console.log(`Response Code: ${successResponse[0]}, Message: ${successResponse[1]}`);
console.log(`Response Code: ${notFoundResponse[0]}, Message: ${notFoundResponse[1]}`);

// Named Tuple elements for better readability
type UserCoordinate = [latitude: number, longitude: number];
const homeLocation: UserCoordinate = [37.7749, -122.4194];
console.log("User Location (Lat, Long):", homeLocation);

enum Direction {
    Up,    // 0
    Down,  // 1
    Left,  // 2
    Right  // 3
}

const testenum = Direction.Left;

console.log(testenum); 
