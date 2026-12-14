import assert from "node:assert/strict";
import { test } from "node:test";
import { AMOUNT, balanceAfter, clamp, firstNightInterest } from "./interest.ts";

test("one year grows by exactly the APY", () => {
  assert.equal(balanceAfter(10_000, 12).toFixed(2), "10410.00");
});

test("two years compound", () => {
  assert.equal(balanceAfter(10_000, 24).toFixed(2), "10836.81");
});

test("the first night matches the amount quoted in the copy", () => {
  assert.equal(firstNightInterest(10_000).toFixed(2), "1.10");
});

test("values stay inside the simulator limits", () => {
  assert.equal(clamp(0, AMOUNT.min, AMOUNT.max), AMOUNT.min);
  assert.equal(clamp(101_000, AMOUNT.min, AMOUNT.max), AMOUNT.max);
});
