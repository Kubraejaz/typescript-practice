"use strict";
// =====================================================
// Exercise 13: Abstract Classes, Interfaces & Polymorphism
// =====================================================
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    constructor(name) {
        this.name = name;
    }
    describe() {
        return `${this.name}: area = ${this.area().toFixed(2)}, perimeter = ${this.perimeter().toFixed(2)}`;
    }
}
class Rectangle extends Shape {
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    perimeter() {
        return 2 * (this.width + this.height);
    }
}
class Circle extends Shape {
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
    perimeter() {
        return 2 * Math.PI * this.radius;
    }
}
function totalArea(shapes) {
    return shapes.reduce((sum, shape) => sum + shape.area(), 0);
}
// Test polymorphism
const shapes = [
    new Rectangle(10, 5),
    new Circle(4),
    new Rectangle(3, 7)
];
for (const shape of shapes) {
    console.log(shape.describe());
}
console.log(`Total area: ${totalArea(shapes).toFixed(2)}`);
