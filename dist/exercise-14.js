"use strict";
// ============================================
// Exercise 14: Function Overloads & Tuples
// ============================================
Object.defineProperty(exports, "__esModule", { value: true });
function swap(pair) {
    return [pair[1], pair[0]];
}
function getMinMax(numbers) {
    if (numbers.length === 0) {
        throw new Error("Cannot compute min/max of an empty array");
    }
    return [Math.min(...numbers), Math.max(...numbers)];
}
function formatValue(value) {
    if (typeof value === "number") {
        return value.toFixed(2);
    }
    if (value instanceof Date) {
        return value.toISOString().split("T")[0];
    }
    const [lat, lng] = value;
    return `(${lat.toFixed(4)}, ${lng.toFixed(4)})`;
}
function createRange(startOrEnd, end) {
    const start = end === undefined ? 0 : startOrEnd;
    const stop = end === undefined ? startOrEnd : end;
    const result = [];
    for (let i = start; i < stop; i++) {
        result.push(i);
    }
    return result;
}
// Runtime tests
const coords = [33.6844, 73.0479];
const pair = ["score", 95];
const [min, max] = getMinMax([12, 4, 27, 9, 18]);
console.log("Swapped pair:", swap(pair));
console.log("Min / Max:", { min, max });
console.log("Formatted number:", formatValue(42.567));
console.log("Formatted date:", formatValue(new Date("2027-01-02T00:00:00Z")));
console.log("Formatted coords:", formatValue(coords));
console.log("Range (5):", createRange(5));
console.log("Range (3, 8):", createRange(3, 8));
