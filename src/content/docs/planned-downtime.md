# Planned downtime

A downtime window holds chosen destinations while their system is under maintenance. Messages keep arriving and wait in the queue, no delivery attempt is used, and they are released at a pace you choose.

## Plan a window

1. On **Downtime**, press **Plan downtime**.
2. Name it and set the start and end. It can last up to seven days.
3. Tick the destinations to hold, up to 64.
4. Set the drain pace in messages a minute. The default is 60, and the most is 6,000.

You can also start from the menu beside a destination on Routes, or beside a route on Queues. Planning a window does not change any route.

Turn on **Sources that go quiet too** when the same work stops a feed that sends to you, so its silence raises no alert.

A window cannot start in the past, or overlap another on the same destination.

## During the window

The backlog alerts it causes on those routes are expected, so they are not raised. Failed deliveries and dead letters still raise alerts, on those routes and every other.

## Afterwards

Each destination is released at the drain pace, so a system coming back is not flooded. Messages that arrive during the drain go through at the same pace.

## The report

Each finished window has a report: how many messages waited, how long the longest waited, how long the drain took and how many landed. **Matches the receipts** means signed delivery receipts account for every message held at the end.

## Cancel or end early

A window that has not started can be cancelled. **End now** ends a running one and starts the drain. Both are recorded.
