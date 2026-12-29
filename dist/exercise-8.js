"use strict";
// ======================================
// Exercise 8: Utility Types
// ======================================
Object.defineProperty(exports, "__esModule", { value: true });
// 3. Partial + Omit: immutable update helper
function updateTask(task, updates) {
    return {
        ...task,
        ...updates
    };
}
// 4. Record: count tasks grouped by priority
function countByPriority(tasks) {
    return tasks.reduce((counts, task) => {
        counts[task.priority] += 1;
        return counts;
    }, { low: 0, medium: 0, high: 0 });
}
// Sample tasks using CreateTaskInput
let nextTaskId = 1;
function createTask(input) {
    return {
        id: nextTaskId++,
        ...input,
        completed: false
    };
}
const tasks = [
    createTask({
        title: "Learn Generics",
        description: "Complete Exercise 6",
        priority: "high"
    }),
    createTask({
        title: "Practice Narrowing",
        description: "Complete Exercise 7",
        priority: "medium"
    }),
    createTask({
        title: "Review Utility Types",
        description: "Complete Exercise 8",
        priority: "high"
    }),
    createTask({
        title: "Clean up notes",
        description: "Organize TypeScript snippets",
        priority: "low"
    })
];
// Update a task without mutating the original
const updatedTask = updateTask(tasks[0], { completed: true });
// Build task previews
const previews = tasks.map(({ id, title, completed }) => ({
    id,
    title,
    completed
}));
// Display results
console.log("Original Task 1:", tasks[0]);
console.log("Updated Task 1:", updatedTask);
console.log("Task Previews:", previews);
console.log("Counts by Priority:", countByPriority(tasks));
