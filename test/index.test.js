import test from "node:test";
import assert from "node:assert/strict";
import greet, { greet as namedGreet } from "../src/index.js";

test("uses world when no name is provided", () => {
  assert.equal(greet(), "Hello, world!");
});

test("greets a supplied name", () => {
  assert.equal(namedGreet("Afternoon"), "Hello, Afternoon!");
});

test("trims surrounding whitespace", () => {
  assert.equal(greet("  dummy  "), "Hello, dummy!");
});

test("uses the default name for an empty string", () => {
  assert.equal(greet("   "), "Hello, world!");
});

test("rejects non-string names", () => {
  assert.throws(() => greet(123), {
    name: "TypeError",
    message: "name must be a string."
  });
});
