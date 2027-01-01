// ==========================================
// Exercise 9: Classes & Access Modifiers
// ==========================================

class BankAccount {
    public readonly accountNumber: string;
    public owner: string;
    protected balance: number;
    private transactionHistory: string[] = [];

    constructor(accountNumber: string, owner: string, initialBalance: number = 0) {
        if (initialBalance < 0) {
            throw new Error("Initial balance cannot be negative");
        }
        this.accountNumber = accountNumber;
        this.owner = owner;
        this.balance = initialBalance;
        this.recordTransaction(`Account opened with balance $${initialBalance}`);
    }

    public get currentBalance(): number {
        return this.balance;
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            throw new Error("Deposit amount must be positive");
        }
        this.balance += amount;
        this.recordTransaction(`Deposited $${amount}`);
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be positive");
        }
        if (amount > this.balance) {
            throw new Error("Insufficient funds");
        }
        this.balance -= amount;
        this.recordTransaction(`Withdrew $${amount}`);
    }

    public getStatement(): readonly string[] {
        return [...this.transactionHistory];
    }

    protected recordTransaction(entry: string): void {
        this.transactionHistory.push(entry);
    }
}

class SavingsAccount extends BankAccount {
    private interestRate: number;

    constructor(
        accountNumber: string,
        owner: string,
        initialBalance: number,
        interestRate: number
    ) {
        super(accountNumber, owner, initialBalance);
        this.interestRate = interestRate;
    }

    public applyInterest(): number {
        const interest = Number((this.balance * this.interestRate).toFixed(2));
        this.balance += interest;
        this.recordTransaction(`Interest applied: $${interest}`);
        return interest;
    }
}

// Test BankAccount
const checking = new BankAccount("ACC-1001", "Ali", 500);
checking.deposit(200);
checking.withdraw(150);

console.log(`${checking.owner} (${checking.accountNumber}) balance: $${checking.currentBalance}`);
console.log("Checking statement:", checking.getStatement());

// Test SavingsAccount
const savings = new SavingsAccount("SAV-2001", "Sara", 1000, 0.05);
const earned = savings.applyInterest();
savings.deposit(250);

console.log(`${savings.owner} (${savings.accountNumber}) earned interest: $${earned}`);
console.log(`${savings.owner} balance: $${savings.currentBalance}`);
console.log("Savings statement:", savings.getStatement());
