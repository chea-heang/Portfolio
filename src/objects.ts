// ==========================================
// TYPESCRIPT OBJECTS EXPLAINED
// ==========================================

console.log("=== 3. OBJECTS IN TYPESCRIPT ===\n");

// 1. Type Aliases for Objects
// Use `type` to define the shape/structure of an object.
type Product = {
  readonly id: number;      // Cannot be changed after creation
  name: string;
  price: number;
  description?: string;     // Optional property
};

const laptop: Product = {
  id: 101,
  name: "MacBook Pro",
  price: 1999.99,
  description: "High performance laptop for developers"
};

const mouse: Product = {
  id: 102,
  name: "Wireless Mouse",
  price: 29.99
  // description is omitted because it's optional
};

console.log("Product 1:", laptop);
console.log("Product 2:", mouse);

// 2. Interfaces (Preferred for object-oriented designs & extensibility)
interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
}

// Extending Interfaces
interface AdminUser extends User {
  role: "superadmin" | "moderator";
  permissions: string[];
}

const regularUser: User = {
  id: 1,
  username: "johndoe",
  email: "john@example.com",
  isActive: true
};

const adminUser: AdminUser = {
  id: 2,
  username: "admin_sarah",
  email: "sarah@company.com",
  isActive: true,
  role: "superadmin",
  permissions: ["create_user", "delete_user", "manage_billing"]
};

console.log("Regular User:", regularUser);
console.log("Admin User:", adminUser);

// 3. Dynamic Keys (Index Signatures)
// When you don't know all property names in advance, but know the key/value types.
interface ItemStock {
  [itemName: string]: number; // String keys, Number values
}

const inventory: ItemStock = {
  apples: 50,
  bananas: 120,
  oranges: 75
};

console.log("Inventory Stock:", inventory);

// 4. Object Methods
// Objects containing functions (methods) typed cleanly
interface Calculator {
  brand: string;
  calculateTax(amount: number, taxRate: number): number;
}

const myCalc: Calculator = {
  brand: "TechCalc",
  calculateTax(amount, taxRate) {
    return amount * taxRate;
  }
};

console.log(`${myCalc.brand} Tax on $100 @ 8%: $${myCalc.calculateTax(100, 0.08)}`);
