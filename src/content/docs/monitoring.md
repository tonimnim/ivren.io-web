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

If the collector needs an API key, give the header's name and value. The value is kept with the other credentials.

## Size the storage

`ivren capacity plan` estimates the disk a workload needs from your message rates and your retention policy:

```shell
ivren capacity plan -input workload.json -retention policy.json
```
