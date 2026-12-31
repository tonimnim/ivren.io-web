# Your first route

A route receives messages from one source and sends each one to one or more destinations. This page takes a new installation from no routes to a test message delivered, on one machine.

## Before you start

- [Install Ivren](/docs/quick-start) and create the administrator account.
- Activate the machine. Running the engine needs a paid licence; see [Licensing and activation](/docs/licensing-activation).
- Use sample messages only, never a real patient's.

## Create the starter route

1. Open **Routes** and press **Create starter route**.
2. Note the address it shows. It is the first free port from 2575 to 2585, usually `127.0.0.1:2575`.

The starter route receives HL7 over MLLP on this computer and writes each message to an outbox folder. Nothing on another machine can reach it.

## Activate a retention policy

The engine keeps messages it could not deliver, so it will not start until a policy says how long they wait for review.

1. Open **Retention**.
2. Under Installed policies, find `ivren-hospital-default` and press **Activate**.
3. Press **Activate** again to confirm.

Activating a policy deletes nothing. See [Retention](/docs/retention).

## Start the engine

Open **Engine** and press **Start**. If it refuses, the screen says why. The usual reasons are no routes, no active retention policy, or a port already in use.

## Send a test message

On the route's row, open **Send test**:

- **One admission** sends a single synthetic admission.
- **A patient's stay** sends a whole stay, from admission to discharge, as a series of messages.
- **A stay with an edge case** adds one awkward case, such as a very long name or a cancelled order.

Every test message names nobody real. The confirmation shows its control ID.

## Follow it

Open **Messages** and search for that control ID. A Journey card shows each step the engine recorded: received, route applied, delivered. The delivered copy is in the outbox folder shown on Routes.

## Send one of your own

Point any HL7 sending tool at the address from the first step. The reply's `MSA` line says what happened:

| Reply | Meaning |
| --- | --- |
| `MSA\|AA` | Ivren stored the message and will deliver it. |
| `MSA\|AE` | It cannot take the message now. Send it again. |
| `MSA\|AR` | It will never take this message, for example because it is the wrong type for the route. |

## Try to break it

- Send something that is not HL7. It is refused, and the next good message still goes through.
- Stop the engine partway through a run of messages, then start it again. Everything answered `AA` is still delivered.

## Next

Connect a real system in its test environment: [Connecting a system](/docs/connecting-a-system).
