import { test } from "node:test";
import assert from "node:assert/strict";
import { changeText, changeClass } from "../widgets/crypto.js";

test("crypto: a 24h change that rounds to zero reads +0.0%, never -0.0%", () => {
  assert.equal(changeText(-0.04), "+0.0%");
  assert.equal(changeText(-0.0001), "+0.0%");
  assert.equal(changeText(-0), "+0.0%");
  assert.equal(changeText(0), "+0.0%");
  assert.equal(changeText(0.04), "+0.0%");
});

test("crypto: changes that do not round to zero keep their sign", () => {
  assert.equal(changeText(-0.05), "-0.1%");
  assert.equal(changeText(-1.25), "-1.3%");
  assert.equal(changeText(0.81), "+0.8%");
  assert.equal(changeText(null), "—");
});

test("crypto: the colour follows the shown change, so +0.0% is not drawn red", () => {
  assert.equal(changeClass(-0.04), "g");
  assert.equal(changeClass(0), "g");
  assert.equal(changeClass(2.4), "g");
  assert.equal(changeClass(-0.05), "r");
  assert.equal(changeClass(-3), "r");
  assert.equal(changeClass(null), "dim");
  assert.equal(changeClass(undefined), "dim");
});
