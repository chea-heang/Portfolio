// ==========================================
// TYPESCRIPT MASTER LESSON: COMBINING FUNCTIONS, ARRAYS & OBJECTS
// ==========================================

import "./functions";
import "./arrays";
import "./objects";

console.log("\n==========================================");
console.log("=== COMBINED REAL-WORLD DEMO ===");
console.log("==========================================\n");

// 1. Defining Object Types & Interfaces
interface Student {
  readonly id: number;
  name: string;
  grades: number[]; // Array inside object
  isEnrolled: boolean;
}

// 2. Sample Data (Array of Objects)
const students: Student[] = [
  { id: 1, name: "Emma Watson", grades: [95, 88, 92], isEnrolled: true },
  { id: 2, name: "Liam Neeson", grades: [78, 82, 80], isEnrolled: true },
  { id: 3, name: "Sophia Loren", grades: [100, 96, 98], isEnrolled: false }
];

// 3. Helper Functions operating on Arrays of Objects
function calculateAverageGrade(grades: number[]): number {
  if (grades.length === 0) return 0;
  const sum = grades.reduce((total, grade) => total + grade, 0);
  return Math.round((sum / grades.length) * 10) / 10;
}

function getTopPerformers(studentList: Student[], threshold: number = 85): string[] {
  return studentList
    .filter((student) => student.isEnrolled) // Filter enrolled students
    .filter((student) => calculateAverageGrade(student.grades) >= threshold) // Filter by avg grade
    .map((student) => `${student.name} (Avg: ${calculateAverageGrade(student.grades)})`); // Map to string format
}

// 4. Run the combined logic
console.log("--- Student Report ---");
students.forEach((student) => {
  const avg = calculateAverageGrade(student.grades);
  const status = student.isEnrolled ? "Active" : "Graduated/Inactive";
  console.log(`Student #${student.id}: ${student.name} | Status: ${status} | GPA Avg: ${avg}`);
});

console.log("\n--- Top Active Performers (Avg >= 85) ---");
const topStudents = getTopPerformers(students);
topStudents.forEach((studentInfo) => console.log(`⭐ ${studentInfo}`));

console.log("\n🚀 TypeScript Basics Demo Completed Successfully!");
