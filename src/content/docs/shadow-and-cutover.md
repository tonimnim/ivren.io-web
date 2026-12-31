# Shadow runs and cutover

A shadow run puts a proposed route beside production on real traffic and delivers nothing from it. Each period, Ivren compares what the route would have sent with what was sent, and signs the result.

## Choose a kind

| Kind | Compares |
| --- | --- |
| Change a running route | Your edit against what the route's destinations were sent |
| Move a route from another engine | Ivren's output against the old engine's record |
| Try a new interface | Nothing; it checks that no message is lost |

**Try a new interface** is the run a drafted map or contract needs before somebody can approve it.

No kind can hold production up. A shadow that falls behind drops copies and counts them as lost coverage.

## Where the old engine's record comes from

Either a folder it writes a copy of each message to, or, for some engines, its own message log. The console shows which it can read. Ivren only reads. For some engines the reader has been tested only against stand-ins, so check the first results by hand.

Mirth must keep its messages in Development or Production storage. The login it reads with is the **Message reader** on [Drift](/docs/history-and-drift#watch-another-engine). Rhapsody is read from a folder only.

The old engine also sends a copy of its inbound messages to the shadow's own listener.

## Read a period

A period is 15, 30 or 60 minutes. Each one is Clean, No traffic, Differs, One side only or Restarted. A difference names the field, the destination and how many messages. Values are shown as tokens.

If a difference is intended, press **Accept** and give a reason. It stays in every report and stops counting against readiness. **Withdraw** undoes it.

## Readiness

Choose how long the shadow must stay clean: 1, 3, 7 or 14 days. The default is 7, and at least one message must have been compared. A difference, lost coverage, a crash, more than an hour stopped or a day of silence starts the count again.

## Cut over

1. When the shadow is ready, press **Prepare cutover**. It records the evidence and the exact routes.
2. A different person, an owner or administrator, presses **Approve**. The approval lasts 24 hours.
3. Press **Cut over**. On a production installation this takes an owner or administrator. The route drains, the new routes are written and the engine starts on them. If the queue does not empty within two minutes, nothing changes.

If the engine refuses the new routes, the previous ones run again. When you move from another engine, you confirm that it no longer runs the interface and that its senders point at Ivren.

## Roll back

**Roll back** restores the routes from before the cutover. It is refused if the routes have changed since. The engine must be running, and on production it takes an owner or administrator.

## On recorded files

`ivren shadow` makes the same comparison offline, from files:

```shell
ivren shadow -route proposed.json -input ./inbound -reference ./sent -o report.json
```

It exits with 0 only when every message is accounted for and nothing differs. Lost coverage is a 1, even when no difference was found.

## Limits

- Up to 8 shadows at once.
- A route moved from another engine must receive over MLLP or HTTP.
- A destination that receives FHIR cannot be compared. Claims are compared byte for byte.
