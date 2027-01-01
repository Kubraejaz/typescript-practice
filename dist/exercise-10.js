"use strict";
// ==========================================
// Exercise 10: Async/Await & Typed Promises
// ==========================================
Object.defineProperty(exports, "__esModule", { value: true });
const mockPosts = [
    { id: 1, title: "Intro to TypeScript", author: "Ali" },
    { id: 2, title: "Understanding Generics", author: "Sara" },
    { id: 3, title: "Async Patterns in TS", author: "Omar" }
];
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function fetchPostById(id) {
    await delay(100);
    const post = mockPosts.find(item => item.id === id);
    if (!post) {
        throw new Error(`Post with id ${id} not found`);
    }
    return post;
}
async function safeFetchPost(id) {
    try {
        const post = await fetchPostById(id);
        return { ok: true, value: post };
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        return { ok: false, error: message };
    }
}
async function fetchMultiplePosts(ids) {
    return Promise.all(ids.map(id => safeFetchPost(id)));
}
async function main() {
    const singleResult = await safeFetchPost(2);
    console.log("Single fetch (id 2):", singleResult);
    const missingResult = await safeFetchPost(99);
    console.log("Single fetch (id 99):", missingResult);
    const batchResults = await fetchMultiplePosts([1, 3, 42]);
    console.log("Batch fetch results:");
    for (const result of batchResults) {
        if (result.ok) {
            console.log(`  Found: "${result.value.title}" by ${result.value.author}`);
        }
        else {
            console.log(`  Error: ${result.error}`);
        }
    }
}
main();
