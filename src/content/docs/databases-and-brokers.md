# Databases and brokers

Every server here is an [approved target](/docs/approved-targets) reached over TLS with its certificate pinned, and signs in with a [credential](/docs/credentials). [Transport settings](/docs/transport-settings) has an example of each. A consumed message is acknowledged only after Ivren has stored it. A sent one counts as delivered only when the server confirms it.

## Databases

PostgreSQL, MySQL, MariaDB, SQL Server and Oracle. The address is written `database://host:port`. Oracle is reached over TCPS only.

**Reading.** A source polls with one `SELECT` that filters and orders by a watermark column and takes two placeholders: the last position and a row limit. The route declares each column, the JSON field it fills and how sensitive it is. Each row becomes one JSON message. The position moves only after the rows are stored, so a stop loses no row.

**Writing.** A destination runs one `INSERT`, `UPDATE`, `DELETE` or `MERGE` for each message, with every placeholder bound from a field. It commits only when the rows affected stay within `max_rows_affected`. It can call one stored procedure instead.

The statement is the route's own text. Nothing in a message is ever read as SQL.

Not built: reading a procedure's output, change data capture, and signing in by certificate, Windows or Kerberos.

## Kafka

Kafka 3 and 4, over TLS, with SASL PLAIN or SCRAM. Each broker in the cluster needs its own approved target.

- A destination produces with acknowledgement from all in-sync replicas.
- A source commits its offset only after Ivren has stored the record. A record can arrive twice, never not at all. Turn on [dedupe](/docs/routes) to hold the repeat.
- Compression: none, gzip, snappy and lz4. Not zstd.

## RabbitMQ

The `amqp` transport publishes persistent messages and counts only the broker's confirm. A message no queue is bound for is returned and parked. Ivren never creates a queue, exchange or binding.

## JMS brokers and AMQP 1.0

JMS is a programming interface, not a wire protocol. Ivren reaches a JMS broker through `amqp1`, the AMQP 1.0 protocol it speaks. A JMS client reads the message as text or bytes, as the route says.

A broker that signs clients in by certificate takes `"sasl": "external"` in place of a login. The same works for RabbitMQ.

## STOMP brokers

The `queue` transport speaks STOMP 1.2, with heartbeats and optional transactions.

## IBM MQ

`ibmmq` uses the queue manager's REST messaging API: text messages, no transactions. IBM MQ's native protocol is not built.

## Messages a route refuses

A broker source must say what becomes of a message the route will not take. A source that does not say is refused.

| Transport | Choices |
| --- | --- |
| `queue` | An `error_destination`, or `"refused": "broker"` |
| `amqp` | An `error_exchange` or `error_routing_key`, or `"refused": "broker"` |
| `amqp1` | An `error_address`, or `"refused": "broker"` |
| `kafka` | An `error_topic`, or `"refused": "skip"`, which moves past the record |
| `ibmmq` | An `error_queue`, always |

`"refused": "broker"` leaves the message to the broker's own dead-letter policy. Name an error destination where refused messages must be kept. Some brokers drop them, and a skipped Kafka record is not read again.
