const assert = require("assert");
const {
  calculateTotalPrice,
  authenticateUser,
  applyDiscount,
} = require("./app");

assert.strictEqual(calculateTotalPrice(5, 10000), 50000);
assert.strictEqual(calculateTotalPrice(-1, 10000), 0);

assert.strictEqual(applyDiscount(200000), 180000);
assert.strictEqual(applyDiscount(50000), 50000);

const prevPassword = process.env.ADMIN_PASSWORD;
try {
  delete process.env.ADMIN_PASSWORD;
  assert.strictEqual(authenticateUser("admin", "rahasia123"), false);

  process.env.ADMIN_PASSWORD = "rahasia123";
  assert.strictEqual(authenticateUser("admin", "rahasia123"), true);
  assert.strictEqual(authenticateUser("admin", "salah"), false);
  assert.strictEqual(authenticateUser("", "rahasia123"), false);
} finally {
  if (prevPassword === undefined) {
    delete process.env.ADMIN_PASSWORD;
  } else {
    process.env.ADMIN_PASSWORD = prevPassword;
  }
}

console.log("All tests passed!");
