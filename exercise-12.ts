// ======================================================
// Exercise 12: Mapped, Conditional & Template Literal Types
// ======================================================

// 1. Template Literal Types
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type RoutePath = "/users" | "/posts" | "/login";
type EndpointKey = `${HttpMethod} ${RoutePath}`;

type EventName<T extends string> = `on${Capitalize<T>}`;

// 2. Mapped Types
type ValidationErrors<T> = {
    [K in keyof T]?: string;
};

type Immutable<T> = {
    readonly [K in keyof T]: T[K];
};

// 3. Conditional Types
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
type ElementType<T> = T extends (infer U)[] ? U : T;

// Example usage with ValidationErrors<T>
interface LoginForm {
    email: string;
    password: string;
}

function validateLogin(form: Immutable<LoginForm>): ValidationErrors<LoginForm> {
    const errors: ValidationErrors<LoginForm> = {};

    if (!form.email.includes("@")) {
        errors.email = "Please enter a valid email address";
    }

    if (form.password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    }

    return errors;
}

// Example usage with EndpointKey
function registerRoute(method: HttpMethod, path: RoutePath): EndpointKey {
    return `${method} ${path}`;
}

// Compile-time type demonstrations
type ResolvedUser = UnwrapPromise<Promise<LoginForm>>; // LoginForm
type StringElement = ElementType<string[]>; // string
type ClickEvent = EventName<"click">; // "onClick"

const sampleEvent: ClickEvent = "onClick";
const resolvedSample: ResolvedUser = {
    email: "sara@example.com",
    password: "securePassword123"
};
const firstTag: StringElement = "typescript";

// Runtime tests
const route1 = registerRoute("GET", "/users");
const route2 = registerRoute("POST", "/login");

console.log("Registered routes:", [route1, route2]);
console.log("Event name:", sampleEvent);
console.log("Tag:", firstTag);
console.log("Valid form errors:", validateLogin(resolvedSample));
console.log("Invalid form errors:", validateLogin({ email: "bad", password: "123" }));
