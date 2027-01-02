// ============================================
// Exercise 14: Function Overloads & Tuples
// ============================================

// 1. Named Tuple Types
type Coordinate = readonly [lat: number, lng: number];
type Pair<A, B> = [first: A, second: B];

function swap<A, B>(pair: Pair<A, B>): Pair<B, A> {
    return [pair[1], pair[0]];
}

function getMinMax(numbers: readonly number[]): [min: number, max: number] {
    if (numbers.length === 0) {
        throw new Error("Cannot compute min/max of an empty array");
    }
    return [Math.min(...numbers), Math.max(...numbers)];
}

// 2. Function Overloads
function formatValue(value: number): string;
function formatValue(value: Date): string;
function formatValue(value: Coordinate): string;
function formatValue(value: number | Date | Coordinate): string {
    if (typeof value === "number") {
        return value.toFixed(2);
    }

    if (value instanceof Date) {
        return value.toISOString().split("T")[0];
    }

    const [lat, lng] = value;
    return `(${lat.toFixed(4)}, ${lng.toFixed(4)})`;
}

// Overloaded range builder
function createRange(end: number): number[];
function createRange(start: number, end: number): number[];
function createRange(startOrEnd: number, end?: number): number[] {
    const start = end === undefined ? 0 : startOrEnd;
    const stop = end === undefined ? startOrEnd : end;
    const result: number[] = [];

    for (let i = start; i < stop; i++) {
        result.push(i);
    }

    return result;
}

// Runtime tests
const coords: Coordinate = [33.6844, 73.0479];
const pair: Pair<string, number> = ["score", 95];
const [min, max] = getMinMax([12, 4, 27, 9, 18]);

console.log("Swapped pair:", swap(pair));
console.log("Min / Max:", { min, max });
console.log("Formatted number:", formatValue(42.567));
console.log("Formatted date:", formatValue(new Date("2027-01-02T00:00:00Z")));
console.log("Formatted coords:", formatValue(coords));
console.log("Range (5):", createRange(5));
console.log("Range (3, 8):", createRange(3, 8));
