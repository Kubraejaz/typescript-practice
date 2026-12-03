
interface RegisterInput {
    name: string;
    email: string;
    password: string;
}

interface RegisteredUser {
    id: number;
    name: string;
    email: string;
    createdAt: Date;
}

const users: RegisteredUser[] = [];

let nextId = 1;

function registerUser(input: RegisterInput): RegisteredUser {

    // 1. Validate name
    if (input.name.trim() === "") {
        throw new Error("Name cannot be empty");
    }

    // 2. Validate email
    if (!input.email.includes("@")) {
        throw new Error("Invalid email address");
    }

    // 3. Validate password
    if (input.password.length < 8) {
        throw new Error("Password must be at least 8 characters");
    }

    // 4. Check duplicate email
    const existingUser = users.find(
        user => user.email.toLowerCase() === input.email.trim().toLowerCase()
    );

    if (existingUser) {
        throw new Error("Email is already registered");
    }

    // 5. Create new user (never include password)
    const newUser: RegisteredUser = {
        id: nextId++,
        name: input.name.trim(),
        email: input.email.trim(),
        createdAt: new Date()
    };

    // 6. Store user
    users.push(newUser);

    // 7. Return registered user
    return newUser;
}

// Test registration
try {
    const user1 = registerUser({
        name: "Sara",
        email: "sara@x.com",
        password: "secret123"
    });

    console.log("Registration successful:", user1);

    const user2 = registerUser({
        name: "Bad",
        email: "nope",
        password: "123"
    });

    console.log("Registration successful:", user2);

} catch (err) {
    console.error("Registration Error:", (err as Error).message);
}
