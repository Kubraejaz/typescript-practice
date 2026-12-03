"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Category;
(function (Category) {
    Category[Category["Electronics"] = 0] = "Electronics";
    Category[Category["Clothing"] = 1] = "Clothing";
    Category[Category["Books"] = 2] = "Books";
})(Category || (Category = {}));
function applyDiscount(product, percent) {
    return {
        ...product,
        price: product.price - (product.price * percent / 100)
    };
}
function filterByCategory(products, c) {
    return products.filter(product => product.category === c);
}
// Sample products
const products = [
    {
        id: 1,
        title: "Laptop",
        price: 1000,
        category: Category.Electronics,
        inStock: true,
        tags: ["computer", "technology"]
    },
    {
        id: 2,
        title: "T-Shirt",
        price: 30,
        category: Category.Clothing,
        inStock: true,
        tags: ["fashion", "cotton"]
    },
    {
        id: 3,
        title: "TypeScript Book",
        price: 50,
        category: Category.Books,
        inStock: false,
        tags: ["programming", "education"]
    }
];
// Apply 10% discount to Laptop
const discountedProduct = applyDiscount(products[0], 10);
console.log("Discounted Product:", discountedProduct);
// Filter electronics products
const electronics = filterByCategory(products, Category.Electronics);
console.log("Electronics Products:", electronics);
