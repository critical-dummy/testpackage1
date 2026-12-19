const DEFAULT_NAME = "world";

/**
 * Create a greeting for the supplied name.
 *
 * @param {string} name Name to greet. Empty strings use "world".
 * @returns {string} A greeting message.
 */
export function greet(name = DEFAULT_NAME) {
  if (typeof name !== "string") {
    throw new TypeError("name must be a string.");
  }

  const normalizedName = name.trim() || DEFAULT_NAME;
  return `Hello, ${normalizedName}!`;
}

export default greet;
