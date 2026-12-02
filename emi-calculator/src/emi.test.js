import assert from "node:assert/strict";
import { calculateEMI, parseNumber } from "./emi.js";

// ₹10,00,000 at 10% for 5 years (60 months) -> EMI ≈ 21,247
const a = calculateEMI(1000000, 10, 60);
assert.equal(Math.round(a.emi), 21247);
assert.equal(Math.round(a.totalInterest), 274823);

// 0% interest splits the principal evenly
const b = calculateEMI(120000, 0, 12);
assert.equal(b.emi, 10000);
assert.equal(b.totalInterest, 0);

assert.equal(parseNumber("10,00,000"), 1000000);
assert.equal(parseNumber("8.5"), 8.5);
assert.ok(Number.isNaN(parseNumber("abc")));
assert.ok(Number.isNaN(parseNumber("")));
assert.ok(Number.isNaN(parseNumber("-5")));

console.log("All tests passed");
