# Planning a change

A plan shows what a route change would do before you apply it. Ivren replays the traffic it recorded through the current routes and the proposed ones, delivers nothing, and compares what comes out.

## Make a plan

1. On **Routes**, press **Edit routes** and change the document.
2. Choose how much traffic to replay: the last 24 hours, 3 days or 7 days.
3. Press **Plan**.

The engine must be running, because it holds the recorded traffic. A plan rehearses about two messages a second and up to 200 messages for each changed route, so busy routes take minutes.

## Read the verdict

| Verdict | Meaning |
| --- | --- |
| Nothing lost | No field and no delivery would be lost. |
| Loses data | The change drops a field, loses deliveries, or parks more messages. |
| Not fully rehearsed | There was no traffic to replay, the route was sampled, or it cannot be compared. |

Nothing lost does not mean nothing changes. Values that change and fields that are added are still listed under each route, so read the list. Differences are named by destination and field, never by value.

Only HL7 v2 destinations are compared field by field.

## Apply it

**Apply** appears once the plan for exactly that text has finished. Edit the text and you plan again. A Loses data verdict does not block it: the person applying decides, with the plan in front of them.

> Messages still queued on a route you change move to [Dead letters](/docs/queues-and-dead-letters) when the engine starts again. Let its queue empty first, or replay them afterwards.

On a production installation, only an owner or administrator can apply. Applying stops the engine, writes the new routes and starts it again. If the engine refuses the new routes, the previous ones are written back and run.

## From the command line

```shell
ivren plan -state $state -actor NAME -hours 72 -o plan.json proposed.json
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

| Exit code | Meaning |
| --- | --- |
| 0 | Nothing recorded would be lost |
| 1 | A field or a delivery would be lost |
| 2 | The plan could not run |
| 3 | A changed route could not be fully rehearsed |
| 4 | The proposal was refused |

## Changes nobody planned

If the engine starts on changed routes with no matching plan, the start is recorded as an unrehearsed change, naming who started it. It is recorded, not blocked.

## Review as a file

For teams that review changes outside the console, `ivren change` passes a proposal between hands. The author cannot approve their own, an approval expires after seven days by default, and editing the routes afterwards makes it useless.

```shell
ivren change propose -routes routes.json -author ANN -o change.json
ivren change review -change change.json -actor BEN
ivren change approve -change change.json -approver CAT
```
