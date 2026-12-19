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

## Afternoon classic-script runtime

The root `afternoon.js` file is a browser-ready classic script for Afternoon's blocking loader. This runtime is prepared for package version `1.0.1`. It registers `greet`, `sum`, and `testpackage1` on `globalThis`.

```html
<script src="https://afternoon.devs.surf/afternoon.js"></script>
<script>
  afternoon.load("critical-dummy/testpackage1@1.0.1");
  greet("Afternoon");
</script>
```

For a release using this entry, publish a new package version with this entry URL:

`https://cdn.jsdelivr.net/gh/critical-dummy/testpackage1@main/afternoon.js`

The existing `1.0.0` registry entry still points to the ES module at `src/index.js`; use `loadModule()` for that existing version.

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
