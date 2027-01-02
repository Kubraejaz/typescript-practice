"use strict";
// ======================================================
// Exercise 12: Mapped, Conditional & Template Literal Types
// ======================================================
Object.defineProperty(exports, "__esModule", { value: true });
function validateLogin(form) {
    const errors = {};
    if (!form.email.includes("@")) {
        errors.email = "Please enter a valid email address";
    }
    if (form.password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    }
    return errors;
}
// Example usage with EndpointKey
function registerRoute(method, path) {
    return `${method} ${path}`;
}
const sampleEvent = "onClick";
const resolvedSample = {
    email: "sara@example.com",
    password: "securePassword123"
};
const firstTag = "typescript";
// Runtime tests
const route1 = registerRoute("GET", "/users");
const route2 = registerRoute("POST", "/login");
console.log("Registered routes:", [route1, route2]);
console.log("Event name:", sampleEvent);
console.log("Tag:", firstTag);
console.log("Valid form errors:", validateLogin(resolvedSample));
console.log("Invalid form errors:", validateLogin({ email: "bad", password: "123" }));
