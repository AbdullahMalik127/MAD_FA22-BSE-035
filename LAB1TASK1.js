function add(a, b) {
    if (a === undefined) a = 0;
    if (b === undefined) b = 0;
    return a + b;
}

function subtract(a = 0, b = 0) {
    return a - b;
}

function multiply(...numbers) {
    let result = 1;
    for (let n of numbers) {
        result *= n;
    }
    return result;
}

function divide() {
    if (arguments.length === 0) return 0;
    let result = arguments[0];
    for (let i = 1; i < arguments.length; i++) {
        result /= arguments[i];
    }
    return result;
}

console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10));
console.log("Multiply:", multiply(2, 3, 4));
console.log("Divide:", divide(100, 5, 2));
