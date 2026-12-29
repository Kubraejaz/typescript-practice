"use strict";
// ======================================
// Exercise 6: Generics
// ======================================
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Wrap any value in a typed API response
function wrapInResponse(data, message) {
    return {
        success: true,
        data,
        message
    };
}
// 2. Get the last item from any array
function getLastItem(items) {
    return items.length > 0 ? items[items.length - 1] : undefined;
}
// 3. Find the first item matching a specific property and value
function findByProperty(items, key, value) {
    return items.find(item => item[key] === value);
}
// 4. Test with string[]
const colors = ["red", "green", "blue"];
console.log("Wrapped string array:", wrapInResponse(colors, "Colors loaded"));
console.log("Last color:", getLastItem(colors));
console.log("Empty array last item:", getLastItem([]));
const students = [
    { id: 1, name: "Ali", grade: "A" },
    { id: 2, name: "Sara", grade: "B" },
    { id: 3, name: "Omar", grade: "A" }
];
const foundStudent = findByProperty(students, "name", "Sara");
console.log("Wrapped student:", wrapInResponse(foundStudent, "Student lookup complete"));
console.log("Last student:", getLastItem(students));
console.log("Student with id 3:", findByProperty(students, "id", 3));
console.log("Student with id 99:", findByProperty(students, "id", 99));
