# Programs

When filters, transforms and a [map](/docs/maps) cannot express the work, a route can hand its message to a WebAssembly module you write. A program can turn one message into several, or refuse it.

It has no files, network or clock. The module is pinned by its digest, so what was reviewed is what runs.

## Declare it

The first route sends to the program:

```json
{
  "key": "split-panel",
  "name": "Split panel",
  "enabled": true,
  "transport": "program",
  "address": "split.wasm",
  "program": {
    "digest": "sha256:…",
    "budget_ms": 50,
    "emits": ["lab"]
  }
}
```

Each route that receives what it emits names the first route as its source:

```json
"source": {
  "name": "From the splitter",
  "transport": "route",
  "address": "panel-in"
}
```

Here the first route's key is `panel-in`, and the receiving route's key is `lab`, as listed in `emits`.

## Limits

| | |
| --- | --- |
| Module | 8 MB |
| Memory | 16 MB |
| Time for each message | 1 to 5,000 ms, set by `budget_ms` |
| Routes it can emit to | 1 to 16 |

It cannot use WASI, and a destination cannot have both a program and a map.

## Write a module

Export the memory as `memory`, and a function called `process` that takes and returns nothing. It is called once for each message.

Import only these, from a module called `ivren`:

| Function | What it does |
| --- | --- |
| `input_size`, `input_read` | Read the message |
| `emit` | Send a message to one of the routes in `emits` |
| `refuse` | Park the message in Dead letters, with a code |
| `count` | Add to a counter |

It also declares what it does in a custom section called `ivren.manifest`, one line for each route, refusal code and counter:

```text
emit lab
refuse 1 No order number
counter 1 Panels split
```

## Check a module

```shell
ivren program inspect split.wasm
```

It prints what the module imports and declares, and its digest. Add `-json` for a script.
