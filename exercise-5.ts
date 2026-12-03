
type OrderStatus = "pending" | "shipped" | "delivered";

interface Order {
    id: number;
    customer: string;
    amount: number;
    status: OrderStatus;
}

const orders: Order[] = [
    { id: 1, customer: "Ali", amount: 120, status: "delivered" },
    { id: 2, customer: "Sara", amount: 80, status: "pending" },
    { id: 3, customer: "Omar", amount: 200, status: "shipped" },
    { id: 4, customer: "Mona", amount: 50, status: "delivered" },
];

// 1. Get all delivered orders
const deliveredOrders = orders.filter(
    order => order.status === "delivered"
);

// 2. Get a list of customer names
const customerNames: string[] = orders.map(
    order => order.customer
);

// 3. Calculate total revenue
const totalRevenue = orders.reduce(
    (total, order) => total + order.amount,
    0
);

// 4. Find the order with ID 3
const findById = orders.find(
    order => order.id === 3
);

// 5. Sort orders by amount, highest first
const sortedOrders = [...orders].sort(
    (a, b) => b.amount - a.amount
);

// Display results
console.log("Delivered Orders:", deliveredOrders);

console.log("Customer Names:", customerNames);

console.log("Total Revenue:", totalRevenue);

console.log("Order with ID 3:", findById);

console.log("Sorted Orders (Highest First):", sortedOrders);
