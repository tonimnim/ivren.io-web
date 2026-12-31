# When a feed stops

Work outwards from the moment it stopped.

## Find when

Open **History**. It draws each route's traffic by the hour beside engine starts, configuration changes and alerts, so the last busy hour and what happened next to it are on one page. You can also ask [Orion](/docs/orion) when the feed last received a message.

## Find which side

| What you see | Where the problem is |
| --- | --- |
| The sender has not connected since it stopped | Upstream: the sending system, its queue or the network |
| The sender connects and its messages are refused | What it sends, or the route's rules |
| Messages arrive and wait | The destination, or a hold on the route |
| Messages arrive and are parked | The destination refuses them; read [Dead letters](/docs/queues-and-dead-letters) |

## If the sender is not connecting

1. Check that its outbound interface is running and not suspended. One that stopped after an error often waits for a person to restart it.
2. Check that its own queue is growing. That confirms the messages are safe there.
3. Check that it points at the address and port on Routes.
4. Check that its address is in the route's senders.

## If messages are refused

Ivren refuses a message when:

- the sender's address is not one the route names,
- the message is over 8 MB,
- it cannot be read as a message, or it is a type the route does not take,
- the sender already has 32 connections open,
- or the route is stopped.

## If messages wait

The **Queues** screen names blocked routes and says why. **Unreachable** and **Sign-in refused** come with the reason. Look for a planned downtime window, too: a held route is marked **Held** with the window's name.

## Was anything lost?

Not on Ivren's side. A message answered `AA` was on disk first, and one that was not answered is still with the sender. Messages that could not be delivered are in the queue or in Dead letters.
