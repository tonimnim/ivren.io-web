# Failover pair

Two engines share one state folder. One runs, and the other waits and takes over if the first stops.

> Two engines on one server work today. A pair across two Windows servers does not yet, because the keys that protect the queue are tied to one machine. File shares have not been tested on real file servers.

## How it works

The active engine holds a lease and renews it. If it crashes, freezes or stops making progress, the standby waits for the lease to lapse, takes it and opens the queues. A planned stop hands over at once.

| Setting | Default |
| --- | --- |
| Lease term, `-pair-term` | 30 seconds |
| Clock allowance, `-pair-skew` | 5 seconds |
| Stall limit, `-pair-stall` | 1 minute |

An engine that hangs without crashing is replaced in about a minute and three quarters.

## Set it up

Start both engines with the same routes and state folder, each with its own node name:

```shell
ivren engine run routes.json -state S:/ivren -actor NAME -pair node-a
ivren engine run routes.json -state S:/ivren -actor NAME -pair node-b
```

Commands typed by hand need the options the console adds for you. They are listed in [Install on a Linux server](/docs/linux-server#files-the-console-saves).

A node that steps down exits with code 75. Start it again and it comes back as the standby. One Windows machine can hold one engine service, so on Windows run at least one of the two from a prompt or your own supervisor.

## Shared storage

Use one folder that both engines really share. Never use two copies kept in step by replication, because each engine would see its own lease and both would run. FAT and exFAT are refused.

## What senders see

Give the pair one address that moves with the active engine, such as a floating IP. Ivren does not move it for you. A sender that reaches the standby is refused and tries again.

## What is guaranteed

No acknowledged message is lost. Delivery is at least once, so a message in progress during the takeover may arrive twice.

## Watch it

`ivren engine status` shows which node is active and the last takeover. To move a floating IP, ask each node:

```shell
ivren engine status -state S:/ivren -active node-a
```

It exits with 0 only while that node holds the lease, and 1 otherwise. Alerts are raised for a takeover, a missing standby and a node that stepped down.
