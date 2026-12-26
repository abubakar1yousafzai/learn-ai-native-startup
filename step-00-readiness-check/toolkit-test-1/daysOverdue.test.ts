// Failure tests for daysOverdue(dueDate, today). See SPEC.md in this folder.
// Run with: node --test daysOverdue.test.ts
// These must FAIL until daysOverdue.ts exists and follows SPEC.md.
import { test } from "node:test";
import assert from "node:assert/strict";

// Loaded inside each test, so each test fails on its own until the file exists.
const load = async () => (await import("./daysOverdue.ts")).daysOverdue;

// Rule 5: not due yet, or due today, gives 0.
test("returns 0 when the bill is not due yet", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-01-15", "2026-01-10"), 0);
});

test("returns 0 on the due day itself", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-01-10", "2026-01-10"), 0);
});

test("returns 0 when due tomorrow", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-01-11", "2026-01-10"), 0);
});

// Rule 4: overdue gives the count of calendar days.
test("returns 1 when due yesterday", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-01-09", "2026-01-10"), 1);
});

test("returns 5 when five days overdue", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-01-05", "2026-01-10"), 5);
});

// Rule 6: month, year and leap-day boundaries.
test("counts across a month boundary", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-01-31", "2026-02-02"), 2);
});

test("counts across a year boundary", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2026-12-31", "2027-01-02"), 2);
});

test("counts across a leap day (2028 is a leap year)", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2028-02-28", "2028-03-01"), 2);
});

test("does not count a leap day in a non-leap year (2027)", async () => {
  const daysOverdue = await load();
  assert.equal(daysOverdue("2027-02-28", "2027-03-01"), 1);
});

// Rules 7 and 8: bad input throws, it does not return 0.
test("throws on a date that is not YYYY-MM-DD", async () => {
  const daysOverdue = await load();
  assert.throws(() => daysOverdue("10/01/2026", "2026-01-10"), Error);
});

test("throws on an impossible date", async () => {
  const daysOverdue = await load();
  assert.throws(() => daysOverdue("2026-02-30", "2026-03-01"), Error);
});

// Rule 3: the output is always an integer.
test("always returns a whole number", async () => {
  const daysOverdue = await load();
  const result = daysOverdue("2026-01-01", "2026-01-20");
  assert.equal(Number.isInteger(result), true);
  assert.equal(result, 19);
});
