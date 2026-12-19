export const name = "testpackage1";
export const version = "1.0.0";

export function greet(value = "world") {
  const recipient = String(value).trim() || "world";
  return `Hello, ${recipient}!`;
}

export function sum(...values) {
  return values.reduce((total, value) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      throw new TypeError("All values must be finite numbers.");
    }

    return total + number;
  }, 0);
}

const testpackage1 = Object.freeze({
  name,
  version,
  greet,
  sum
});

export default testpackage1;
