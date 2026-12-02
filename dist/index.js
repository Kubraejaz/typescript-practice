"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
// Input setup
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// ==========================================
// PART 1: LOOPS
// ==========================================
// 1. Print Numbers from 1 to 100
console.log("\n1. Numbers from 1 to 100:");
for (let i = 1; i <= 100; i++) {
    console.log(i);
}
// 2. Print Even Numbers between 1 and 50
console.log("\n2. Even Numbers between 1 and 50:");
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}
// 3. Multiplication Table
rl.question("\n3. Enter a number for multiplication table: ", (input) => {
    const number = Number(input);
    if (!Number.isFinite(number)) {
        console.log("Please enter a valid number.");
    }
    else {
        console.log(`Multiplication Table of ${number}:`);
        for (let i = 1; i <= 10; i++) {
            console.log(`${number} x ${i} = ${number * i}`);
        }
    }
    // ==========================================
    // PART 2: FUNCTIONS
    // ==========================================
    // 4. Find Maximum of Two Numbers
    function findMaximum(a, b) {
        return a > b ? a : b;
    }
    console.log("\n4. Maximum Number:", findMaximum(20, 30));
    // 5. Factorial
    function factorial(n) {
        if (!Number.isInteger(n) || n < 0) {
            throw new Error("Enter a non-negative integer.");
        }
        let result = 1;
        for (let i = 1; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    console.log("\n5. Factorial of 5:", factorial(5));
    // 6. Prime Number Checker
    function isPrime(n) {
        if (!Number.isInteger(n) || n < 2) {
            return false;
        }
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                return false;
            }
        }
        return true;
    }
    console.log("\n6. Is 7 Prime?", isPrime(7) ? "PRIME" : "NOT PRIME");
    // ==========================================
    // PART 3: ARRAYS
    // ==========================================
    // 7. Find Largest Number
    function findLargest(arr) {
        let largest = arr[0];
        for (let i = 1; i < arr.length; i++) {
            if (arr[i] > largest) {
                largest = arr[i];
            }
        }
        return largest;
    }
    const numbers = [10, 25, 5, 80, 40];
    console.log("\n7. Largest Number:", findLargest(numbers));
    // 8. Calculate Sum of Array
    function calculateSum(arr) {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum;
    }
    console.log("\n8. Sum of Array:", calculateSum(numbers));
    // 9. Reverse Array without reverse()
    function reverseArray(arr) {
        const reversed = [];
        for (let i = arr.length - 1; i >= 0; i--) {
            reversed.push(arr[i]);
        }
        return reversed;
    }
    console.log("\n9. Reversed Array:", reverseArray(numbers));
    // 10. Find Duplicate Values
    function findDuplicates(arr) {
        const duplicates = [];
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
                    duplicates.push(arr[i]);
                }
            }
        }
        return duplicates;
    }
    const duplicateNumbers = [10, 20, 30, 20, 40, 10, 50];
    console.log("\n10. Duplicate Numbers:", findDuplicates(duplicateNumbers));
    // ==========================================
    // PART 4: STRINGS
    // ==========================================
    // 11. Palindrome Checker
    function isPalindrome(str) {
        const cleaned = str.toLowerCase().replace(/\s/g, "");
        let reversed = "";
        for (let i = cleaned.length - 1; i >= 0; i--) {
            reversed += cleaned[i];
        }
        return cleaned === reversed;
    }
    console.log("\n11. Palindrome Checker:");
    rl.question("Enter a word: ", (word) => {
        if (isPalindrome(word)) {
            console.log(`${word} is a Palindrome.`);
        }
        else {
            console.log(`${word} is NOT a Palindrome.`);
        }
        rl.close();
    });
});
