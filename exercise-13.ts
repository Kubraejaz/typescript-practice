// =====================================================
// Exercise 13: Abstract Classes, Interfaces & Polymorphism
// =====================================================

interface Printable {
    describe(): string;
}

abstract class Shape implements Printable {
    constructor(public readonly name: string) {}

    abstract area(): number;
    abstract perimeter(): number;

    public describe(): string {
        return `${this.name}: area = ${this.area().toFixed(2)}, perimeter = ${this.perimeter().toFixed(2)}`;
    }
}

class Rectangle extends Shape {
    constructor(
        private readonly width: number,
        private readonly height: number
    ) {
        super("Rectangle");
    }

    public area(): number {
        return this.width * this.height;
    }

    public perimeter(): number {
        return 2 * (this.width + this.height);
    }
}

class Circle extends Shape {
    constructor(private readonly radius: number) {
        super("Circle");
    }

    public area(): number {
        return Math.PI * this.radius * this.radius;
    }

    public perimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

function totalArea(shapes: readonly Shape[]): number {
    return shapes.reduce((sum, shape) => sum + shape.area(), 0);
}

// Test polymorphism
const shapes: Shape[] = [
    new Rectangle(10, 5),
    new Circle(4),
    new Rectangle(3, 7)
];

for (const shape of shapes) {
    console.log(shape.describe());
}

console.log(`Total area: ${totalArea(shapes).toFixed(2)}`);
