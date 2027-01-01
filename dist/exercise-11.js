"use strict";
// ============================================
// Exercise 11: Custom Type Guards & Narrowing
// ============================================
Object.defineProperty(exports, "__esModule", { value: true });
function isObject(value) {
    return typeof value === "object" && value !== null;
}
function isApiUser(value) {
    return (isObject(value) &&
        typeof value.id === "number" &&
        typeof value.name === "string" &&
        typeof value.email === "string");
}
function isApiError(value) {
    return (isObject(value) &&
        typeof value.code === "number" &&
        typeof value.message === "string");
}
function assertIsApiUser(value) {
    if (!isApiUser(value)) {
        throw new Error("Invalid ApiUser payload");
    }
}
function handlePayload(payload) {
    if (isApiUser(payload)) {
        return `User #${payload.id}: ${payload.name} <${payload.email}>`;
    }
    if (isApiError(payload)) {
        return `API Error ${payload.code}: ${payload.message}`;
    }
    return "Unknown payload format";
}
// Test payloads
const payloads = [
    { id: 1, name: "Sara", email: "sara@example.com" },
    { code: 404, message: "Not Found" },
    { id: "wrong", name: 123 },
    null,
    "unexpected string"
];
for (const payload of payloads) {
    console.log(handlePayload(payload));
}
// Test assertion function
const validPayload = { id: 2, name: "Ali", email: "ali@example.com" };
assertIsApiUser(validPayload);
console.log("Asserted user email:", validPayload.email);
