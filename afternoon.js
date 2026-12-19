(function (global) {
  "use strict";

  const DEFAULT_NAME = "world";
  const PACKAGE = "testpackage1";
  const VERSION = "1.0.0";

  function greet(name = DEFAULT_NAME) {
    if (typeof name !== "string") {
      throw new TypeError("name must be a string.");
    }

    const normalizedName = name.trim() || DEFAULT_NAME;
    return "Hello, " + normalizedName + "!";
  }

  function sum(...values) {
    return values.reduce((total, value) => {
      const number = Number(value);

      if (!Number.isFinite(number)) {
        throw new TypeError("All values must be finite numbers.");
      }

      return total + number;
    }, 0);
  }

  const api = Object.freeze({
    name: PACKAGE,
    version: VERSION,
    greet,
    sum
  });

  global.greet = greet;
  global.sum = sum;
  global.testpackage1 = api;
})(globalThis);
