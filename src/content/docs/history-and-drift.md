# History and drift

Two questions after something goes wrong: what changed, and is what runs still what was approved?

## History

**History** puts one time axis under everything: configuration, engine starts, alerts, dead letters and traffic by the hour. Choose 24 hours, 7 days or 31 days, or drag across it to narrow the window.

- Move the pointer to any moment to see which configuration was in force and who started it.
- **What changed** lists each route, destination, target, map and table that was added, removed or changed in the window.
- **What happened** lists every event, oldest first.

Ivren records the configuration each time the engine starts, so the record is what ran, not what was saved. A row that cannot be drawn says why. An empty row means nothing happened.

## Drift

Drift is a difference between what runs and what a person approved, such as an address edited at night. The **Drift** screen checks this engine, and other engines you still run.

| Badge | Meaning |
| --- | --- |
| In step | It matches. |
| A number | That many differences. |
| No baseline | Nothing has been approved to compare with. |
| Unreachable | It could not be read. |
| Not checked | No check has run yet. |

This engine is measured against its last start under an approved change, such as a shadow cutover. Until there is one it shows **No baseline**, and a difference is not caught.

## Watch another engine

Press **Connect a server**, choose its kind and give what the console asks for: an address and a login that can read configuration, or the engine's site folder. Then approve a baseline: what it runs now or, for some engines, the imported estate. Ivren checks it every 15 minutes by default and never changes it.

Scripts and external files are not compared. An edited script shows up in a [shadow run](/docs/shadow-and-cutover) instead, as a difference in the messages.

A difference raises an alert, which clears when the source is back in step. Only owners and administrators approve a baseline.
