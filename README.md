# testpackage1

A small, dependency-free JavaScript package created to test the Afternoon publishing flow.

## Requirements

- Node.js 18 or later for the included test command.
- No runtime dependencies.

## API

### `greet(name?)`

Returns a greeting. The default name is `world`; blank names also fall back to that default.

```js
import greet, { greet as namedGreet } from "./src/index.js";

greet();             // "Hello, world!"
namedGreet("Afternoon"); // "Hello, Afternoon!"
```

The function throws a `TypeError` when the supplied name is not a string.

## Run tests

```sh
npm test
```

## Afternoon publishing test

- Package: `critical-dummy/testpackage1`
- Version: `1.0.0`
- License: MIT
- Entry URL: [jsDelivr](https://cdn.jsdelivr.net/gh/critical-dummy/testpackage1@main/src/index.js)

The entry URL above tracks the repository's `main` branch and is intended for this publishing integration test.
