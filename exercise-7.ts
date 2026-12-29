// ==============================================
// Exercise 7: Discriminated Unions & Narrowing
// ==============================================

type Payment =
    | { method: "card"; last4: string; amount: number }
    | { method: "cash"; amount: number; received: number }
    | { method: "bank"; iban: string; amount: number };

function processPayment(payment: Payment): string {
    switch (payment.method) {
        case "card":
            return `Paid $${payment.amount} with card ending in ${payment.last4}`;

        case "cash": {
            const change = payment.received - payment.amount;
            return `Paid $${payment.amount} in cash (received $${payment.received}, change $${change})`;
        }

        case "bank":
            return `Bank transfer of $${payment.amount} from ${payment.iban}`;

        default: {
            const exhaustiveCheck: never = payment;
            return exhaustiveCheck;
        }
    }
}

// Test all payment methods
const payments: Payment[] = [
    { method: "card", last4: "4242", amount: 120 },
    { method: "cash", amount: 45, received: 50 },
    { method: "bank", iban: "PK36SCBL0000001123456702", amount: 300 }
];

payments.forEach(payment => {
    console.log(processPayment(payment));
});
