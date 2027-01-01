// ============================================
// Exercise 11: Custom Type Guards & Narrowing
// ============================================

interface ApiUser {
    id: number;
    name: string;
    email: string;
}

interface ApiError {
    code: number;
    message: string;
}

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isApiUser(value: unknown): value is ApiUser {
    return (
        isObject(value) &&
        typeof value.id === "number" &&
        typeof value.name === "string" &&
        typeof value.email === "string"
    );
}

function isApiError(value: unknown): value is ApiError {
    return (
        isObject(value) &&
        typeof value.code === "number" &&
        typeof value.message === "string"
    );
}

function assertIsApiUser(value: unknown): asserts value is ApiUser {
    if (!isApiUser(value)) {
        throw new Error("Invalid ApiUser payload");
    }
}

function handlePayload(payload: unknown): string {
    if (isApiUser(payload)) {
        return `User #${payload.id}: ${payload.name} <${payload.email}>`;
    }

    if (isApiError(payload)) {
        return `API Error ${payload.code}: ${payload.message}`;
    }

    return "Unknown payload format";
}

// Test payloads
const payloads: unknown[] = [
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
const validPayload: unknown = { id: 2, name: "Ali", email: "ali@example.com" };
assertIsApiUser(validPayload);
console.log("Asserted user email:", validPayload.email);
