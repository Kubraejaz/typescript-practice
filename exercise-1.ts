
// ======================================
// Exercise 1: Create a Typed User Object
// ======================================

// Step 1: Create User Interface

interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
    isActive: boolean;
    role: "admin" | "user";
}

// Step 2: Create first user (with age)

const user1: User = {
    id: 1,
    name: "Sara",
    email: "sara@gmail.com",
    age: 25,
    isActive: true,
    role: "admin"
};

// Step 3: Create second user (without age)

const user2: User = {
    id: 2,
    name: "Ali",
    email: "ali@gmail.com",
    isActive: false,
    role: "user"
};

// Step 4: Create describeUser function

function describeUser(user: User): string {

    const status = user.isActive ? "active" : "inactive";

    return `${user.name} (${user.role}) – ${status}`;
}

// Step 5: Display results

console.log(describeUser(user1));
console.log(describeUser(user2));

// Step 6: Test wrong data type

// Uncomment this line to see the TypeScript error:

// const wrongUser: User = {
//     id: "one",
//     name: "Sara",
//     email: "sara@gmail.com",
//     isActive: true,
//     role: "admin"
// };
