// ===============================================
// Exercise 15: Generic In-Memory Repository (CRUD)
// ===============================================

interface Entity {
    id: number;
}

class InMemoryRepository<T extends Entity> {
    private items: T[] = [];
    private nextId = 1;

    public create(data: Omit<T, "id">): T {
        const newItem = {
            id: this.nextId++,
            ...data
        } as T;

        this.items.push(newItem);
        return newItem;
    }

    public getAll(): readonly T[] {
        return [...this.items];
    }

    public getById(id: number): T | undefined {
        return this.items.find(item => item.id === id);
    }

    public update(id: number, updates: Partial<Omit<T, "id">>): T | undefined {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return undefined;
        }

        const updatedItem: T = {
            ...this.items[index],
            ...updates
        };

        this.items[index] = updatedItem;
        return updatedItem;
    }

    public delete(id: number): boolean {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return false;
        }

        this.items.splice(index, 1);
        return true;
    }
}

// Test with Book entities
interface Book extends Entity {
    title: string;
    author: string;
    available: boolean;
}

const bookRepo = new InMemoryRepository<Book>();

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
