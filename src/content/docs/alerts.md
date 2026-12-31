# Alerts

While the engine runs it checks every route about every 30 seconds. It raises an alert when a rule is broken and clears it when the route is back inside the rule. An alert carries the route, the condition and the numbers, never message content.

## What raises one

| Condition | As shipped |
| --- | --- |
| Oldest message waiting | Over 15 minutes |
| Queue growing | More than 5 a minute for 15 minutes |
| Queue depth | Over 1,000 for 5 minutes |
| Failed attempts | More than 5 a minute over 5 minutes |
| Dead letters | Any in the last 15 minutes |
| Route held | Meant to be running, but held for repair for 2 minutes. Pausing or stopping it yourself raises nothing |
| Route silent | No message for six times the usual gap, from 5 minutes up to an hour |
| Volume storm | Twenty times the usual rate over 5 minutes, and at least 200 messages |
| Destination unreachable | 5 minutes |
| Receiver not connected | 10 minutes |
| Certificate expiry | 30, 14 and 3 days before, and expired |

Alerts are also raised for a refused sign-in, a nearly full disk, a data contract that flags or holds messages, configuration drift, missing charges, a document nobody acknowledged, a blocked sender, an AI service that does not answer, the SIEM not receiving the audit trail, and changes in a failover pair.

## Silence is learned

Ivren learns how often each route receives at each hour, on weekdays and weekends. A feed that is always quiet at night is not reported for being quiet. For each hour it needs about four hours of watching and 50 messages before it can judge. A slow feed may never reach that, so set its expected interval yourself.

## Change the rules

**Rules** on the Alerts screen opens one set for every route, and a set for any route that needs its own. Each rule can be switched off or given its own numbers.

- **Own rules** gives one route its own set.
- **Shipped rules** puts the defaults back.
- **Expected every** is a feed's usual gap in minutes. 0 leaves Ivren to work it out.
- The **Charges** tab says how many missing charges to tolerate, as a number or a percentage.

## Send alerts somewhere

**Destinations** takes up to eight: email, a webhook, Slack or PagerDuty. Each hears when an alert is raised and when it clears.

- Slack and PagerDuty need no approved target.
- A mail server or webhook on another machine needs an approved target that lists `alert.send`.
- Each destination has its own queue, so one that is down never holds up the engine.

The engine must be running to change them. If a send fails, it is tried again for about half an hour.

| Kind | Needs |
| --- | --- |
| Email | Mail server and port, From, up to 16 recipients, and a username if the server asks |
| Webhook, Slack | A URL |
| PagerDuty | A URL and a routing key |

**Send test alert** checks them. To PagerDuty that opens a real incident and pages whoever is on call, so the console asks first.

## Acknowledge

Press **Acknowledge** on the alert. That records your name, and stops its reminders and escalation. The alert stays open until the condition clears.

```shell
ivren engine alert list -state $state -actor NAME
ivren engine alert acknowledge ID -state $state -actor NAME
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

## If nobody does

An open alert is sent again every 30 minutes by default. You can also choose destinations for escalation, which hear it after 60 minutes with nobody acknowledging. Either time can be 5 minutes to a day, and at least one destination must stay outside escalation. Both are under **Until acknowledged**.
