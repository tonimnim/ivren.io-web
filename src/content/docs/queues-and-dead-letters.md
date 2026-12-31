# Queues and dead letters

Each destination has its own queue on disk. Messages go out in the order they were accepted, and an accepted message survives a crash.

## When a delivery fails

What happens depends on whether the message reached the other system.

| What happened | Ivren |
| --- | --- |
| The destination cannot be reached, turned away the sign-in, or answered HTTP 429 or 503 | Waits, in order, and uses no attempt. It keeps trying for up to 10 days and 7.5 hours. |
| The connection dropped after sending, or it answered with a temporary error | Counts an attempt and tries again. After 12, the message is parked. |
| The destination refused the message | Parks it at once. |

Retries wait 1 second, then double, up to a minute between tries. After a refused sign-in they slow to every five minutes, so a wrong password does not lock the account.

Refusals are `AR` over MLLP, and most 4xx answers over HTTP. Temporary errors are `AE` over MLLP, and 408, 500, 502 and 504 over HTTP.

Press **Retry now** on the Queues screen to try at once, or:

```shell
ivren engine queue retry -state $state -route adt-to-lab -actor NAME
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

## Read the Queues screen

| Word | Meaning |
| --- | --- |
| Waiting | Queued for delivery. |
| In flight | Being delivered now. |
| Blocked | One message is holding up those behind it. |
| Retried | Attempts made again since the engine started. |
| Refused | Messages the route would not accept from its sender. |
| Parked | Set aside since the engine started. |
| Dead letters | All that are parked now, across restarts. |

Each queue also has a badge:

| Badge | Meaning |
| --- | --- |
| Held | Paused, stopped or in planned downtime |
| Sign-in refused | The destination turned the login away |
| Unreachable | No connection to the destination |
| Waiting for receiver | A receiver that connects to Ivren has not |
| Draining | Released after downtime, at the pace you set |

A low delivered count after a restart is a restart, not a loss: the counters start again with the engine.

## Delivered twice

Delivery is at least once. If the answer is lost after the other system filed a message, or the engine stops mid-delivery, the message is sent again. A receiver should recognise a repeat by its control ID.

## Dead letters

A dead letter is a message Ivren stopped trying to deliver and kept for a person. It is parked when:

- the destination refused it,
- 12 attempts reached the destination and failed,
- it waited more than 10 days and 7.5 hours,
- the route could not process it,
- or its route or target changed while it was queued.

Parking one lets the messages behind it move.

## Work through them

1. Open **Dead letters** and read why each one stopped. The reason is a code or a fixed phrase, never what the other system wrote back, because that can hold patient details.
2. Fix the cause: the destination, the map, or the route.
3. Decide whether the message should still go.
4. Resend it from **Messages** while the archive holds it, or replay it:

```shell
ivren engine deadletter list -state $state
ivren engine deadletter replay 1042 -state $state -route adt-to-lab -actor NAME
```

A replay takes the message as it arrived, runs it through the route as it is now, and sends it to the destination that did not take it. So if a map wrote a bad value, fix the map, then replay. The record stays, so replaying twice delivers twice.

The list shows 100 at a time. Add `-limit` for up to 1,000, or `-route` for one route. It works with the engine stopped. Ivren never deletes a dead letter by itself.

## Links that fail partway

Every destination waits up to 10 days and 7.5 hours while it cannot be reached. Some links connect and then fail partway. For those, add `"store_and_forward": true` to the destination: a message is then parked after 1,000 attempts instead of 12, with up to 15 minutes between them.
