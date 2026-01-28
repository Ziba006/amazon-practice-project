import { formatCurrency } from "../javascript-amazon-project-main/scripts/utils/money.js";
// Automated Testing
console.log('test suite: formatCurrency');
console.log('convert cents into dollars');

if (formatCurrency(2095) === '20.95'){
    console.log('passed');
} else {
    console.log('failed');
}

console.log('work with zero');
if (formatCurrency(0) === '0.00'){
    console.log('passed');
} else {
    console.log('failed');
}

console.log('round upto the nearest cents')
if (formatCurrency(2000.5) === '20.01'){
    console.log('passed');
} else {
    console.log('failed');
}
