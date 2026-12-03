
interface Employee {
    name: string;
    baseSalary: number;
    bonus?: number;
    department: string;
}

function calculateSalary(
    emp: Employee,
    taxRate: number = 0.2
): number {
    const totalSalary = emp.baseSalary + (emp.bonus ?? 0);
    const tax = totalSalary * taxRate;

    return totalSalary - tax;
}

function totalPayroll(employees: Employee[]): number {
    return employees.reduce((total, emp) => {
        return total + calculateSalary(emp);
    }, 0);
}

const team: Employee[] = [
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
