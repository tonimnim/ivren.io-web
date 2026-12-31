# MLLP and acknowledgements

MLLP is how most HL7 v2 travels inside a hospital. The sender opens a connection, wraps each message in a start byte and two end bytes, and waits for an acknowledgement before sending the next.

MLLP has no sign-in of its own. Who may send is decided by network address, and encryption comes from TLS around it. Ivren sends MLLP inside TLS. It receives MLLP in the clear only, so a sender that needs encryption uses an [HTTPS source](/docs/connecting-a-system).

## The codes

| Code | Name | Meaning |
| --- | --- | --- |
| `AA` | Application accept | The receiver took responsibility for the message. |
| `AE` | Application error | It cannot take the message now. Send it again. |
| `AR` | Application reject | It will never take this message. |

## When Ivren answers a sender

- `AA` only after the message is on disk, where it survives the engine or the computer stopping.
- `AE` when it cannot store the message right now, for example when the disk is nearly full.
- `AR` when it can never take the message, such as one over 8 MB.

The reply carries the code and the control ID, and nothing else from the message.

## What Ivren does with a receiver's answer

| Answer | Ivren |
| --- | --- |
| `AA` | Marks it delivered. |
| `AE` | Tries again, waiting longer each time. |
| `AR` | Parks the message as a dead letter at once. |
| `CA`, `CE`, `CR` | Tries again. Ivren does not take these as an answer. |
| None in time | Tries again. |

A receiver set to enhanced acknowledgements must be changed to answer `AA`, `AE` or `AR`.

See [Queues and dead letters](/docs/queues-and-dead-letters) for the retry schedule.

## No acknowledgement at all

If a sender hears nothing, its connection is not reaching the engine. Check, in order:

1. The engine is running and the route is enabled.
2. The sender points at the address and port shown on Routes.
3. The sender's address is in the route's senders.
4. The network and firewall let it through.

The message stays with the sender, so nothing is lost.

## Connections

An MLLP destination keeps one connection open and sends one message at a time. It closes after four quiet minutes and is made anew every hour. For a receiver that needs a new connection for each message, add this to the destination:

```json
"connection": "per_message"
```

A source closes a connection after five quiet minutes. If a sender is slow to reconnect, turn on **Keep the connection open when quiet** under **Senders**.
