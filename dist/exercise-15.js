"use strict";
// ===============================================
// Exercise 15: Generic In-Memory Repository (CRUD)
// ===============================================
Object.defineProperty(exports, "__esModule", { value: true });
class InMemoryRepository {
    constructor() {
        this.items = [];
        this.nextId = 1;
    }
    create(data) {
        const newItem = {
            id: this.nextId++,
            ...data
        };
        this.items.push(newItem);
        return newItem;
    }
    getAll() {
        return [...this.items];
    }
    getById(id) {
        return this.items.find(item => item.id === id);
    }
    update(id, updates) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return undefined;
        }
        const updatedItem = {
            ...this.items[index],
            ...updates
        };
        this.items[index] = updatedItem;
        return updatedItem;
    }
    delete(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return false;
        }
        this.items.splice(index, 1);
        return true;
    }
}
const bookRepo = new InMemoryRepository();
const book1 = bookRepo.create({
    title: "Programming TypeScript",
    author: "Boris Cherny",
    available: true
});
const book2 = bookRepo.create({
    title: "Effective TypeScript",
    author: "Dan Vanderkam",
    available: true
});
console.log("Created books:", bookRepo.getAll());
console.log("Find book #1:", bookRepo.getById(book1.id));
const updatedBook = bookRepo.update(book2.id, { available: false });
console.log("Updated book #2:", updatedBook);
console.log("Delete book #1:", bookRepo.delete(book1.id));
console.log("Delete missing #99:", bookRepo.delete(99));
console.log("Remaining books:", bookRepo.getAll());
