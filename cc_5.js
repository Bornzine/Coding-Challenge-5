
const employees = [
    { name: "Alice", hourlyRate: 20, hoursWorked: 38 },
    { name: "Bob", hourlyRate: 18, hoursWorked: 45 },
    { name: "Carlos", hourlyRate: 25, hoursWorked: 50 },
    { name: "Diana", hourlyRate: 22, hoursWorked: 41 }
];



function calculateBasePay(rate, hours) {
    const regularHours = Math.min(hours, 40);
    return regularHours * rate;
}



function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        const overtimeHours = hours - 40;
        return overtimeHours * rate * 1.5;
    }
    return 0;
}


function calculateTaxes(grossPay) {
    const taxRate = 0.15;
    return grossPay * taxRate;
}



function processPayroll(employee) {

    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);

    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;

    return {
        name: employee.name,
        basePay: basePay.toFixed(2),
        overtimePay: overtimePay.toFixed(2),
        grossPay: grossPay.toFixed(2),
        netPay: netPay.toFixed(2)
    };
}



employees.forEach(employee => {
    const payrollInfo = processPayroll(employee);
    console.log(payrollInfo);
});



console.log("TEST BASE PAY:", calculateBasePay(20, 45));
console.log("TEST OVERTIME:", calculateOvertimePay(20, 45));
console.log("TEST TAXES:", calculateTaxes(1000));
