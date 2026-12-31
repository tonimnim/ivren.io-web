# Monitoring

Ivren gives your monitoring tools counts and timings. No message content, control ID or patient identifier is in any metric, trace or log.

## Prometheus

The running engine serves metrics on this machine:

```shell
curl http://127.0.0.1:9464/metrics
```

For each route: messages received, delivered, filtered and parked, attempts retried, queue depth, the age of the oldest waiting message, and delivery time as a histogram. Alerts open by condition are there too.

To let another machine scrape it, start the engine with `-metrics` set to an address, `-metrics-peers` naming the scrapers, and either `-metrics-identity` for TLS or `-metrics-plaintext`. A host that may scrape may not send messages, and the reverse.

## OpenTelemetry

On the Engine screen, open the **OpenTelemetry** card and give your collector's address, usually port 4318. Choose traces, metrics, logs, or all three. Nothing is sent until a collector is set, and it goes only to that collector.

- **Traces:** one for each message, from arrival through each delivery and retry. Search by route or destination to find where a message stopped.
- **Metrics:** the same counts for each route, and a gauge that reads 1 while the engine runs.
- **Logs:** alerts raised and cleared, and the engine starting and stopping.

Give the base address only. Ivren adds `/v1/traces`, `/v1/metrics` and `/v1/logs`. Metrics go every 30 seconds unless you choose 5 seconds to an hour. You can add up to 16 attributes, and a certificate for a collector that uses its own.

If the collector needs an API key, give the header's name and value. It is sent only over HTTPS, unless the collector is on this machine. The value is kept with the other credentials.

## A health check

```shell
ivren engine status -state $state
```

| Exit code | Meaning |
| --- | --- |
| 0 | Running, and nothing needs attention |
| 1 | A route is stopped or blocked, there are dead letters, or the engine is stopping |
| 4 | No engine is running |

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

## Size the storage

`ivren capacity plan` estimates the disk a workload needs from your message rates and your retention policy:

```shell
ivren capacity plan -input workload.json -retention policy.json
```

A workload file, with your own numbers:

```json
{
  "MessagesPerDay": 50000,
  "AverageClinicalBytes": 2000,
  "MaximumClinicalBytes": 200000,
  "TransformedSizeBasisPoints": 10000,
  "Fanout": 2,
  "OutageToleranceMinutes": 1440,
  "DeadLetterRatePPM": 100,
  "DeadLetterRetentionDays": 30,
  "RouteCount": 20,
  "OperationalSnapshotEverySeconds": 60,
  "OperationalSnapshotStoredBytes": 1000,
  "OperationalRetentionDays": 365,
  "AuditEntriesPerMessage": 2,
  "AuditEntryStoredBytes": 600,
  "AuditRetentionDays": 2192,
  "RawArchiveRetentionDays": 0,
  "HeadroomBasisPoints": 2500
}
```

10,000 basis points is 100%. `Fanout` is how many destinations a message goes to on average. The dead-letter, operational and audit days must match the [policy](/docs/retention). In the answer, read `recommended_local_data_disk_bytes`.
