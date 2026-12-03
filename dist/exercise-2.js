"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateSalary(emp, taxRate = 0.2) {
    const totalSalary = emp.baseSalary + (emp.bonus ?? 0);
    const tax = totalSalary * taxRate;
    return totalSalary - tax;
}
function totalPayroll(employees) {
    return employees.reduce((total, emp) => {
        return total + calculateSalary(emp);
    }, 0);
}
const team = [
    {
        name: "Ali",
        baseSalary: 3000,
        department: "IT"
    },
    {
        name: "Sara",
        baseSalary: 4000,
        bonus: 500,
        department: "HR"
    }
];
console.log("Total Payroll:", totalPayroll(team));
