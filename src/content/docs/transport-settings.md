# Transport settings

Each [transport](/docs/transports) has its own block in the [route file](/docs/route-file), named after it, on the source or the destination. This page shows a working example of each. Change the addresses and names to yours.

An interval is a whole number and a unit, such as `30s` or `5m`, from 100 milliseconds to 24 hours. `credential` names a [credential](/docs/credentials) by its `binding` and `purpose`, and `target` names an [approved target](/docs/approved-targets).

## SFTP, FTPS and FTP

Collect from a folder:

```json
"source": {
  "name": "Lab results",
  "transport": "sftp",
  "address": "sftp://files.example.org:22/outbound",
  "target": "lab-files",
  "credential": { "binding": "lab-sftp", "purpose": "sftp-key" },
  "files": {
    "interval": "1m",
    "stable_scans": 2,
    "after": "archive",
    "archive": "/outbound-done",
    "error": "/outbound-error",
    "ignore_suffixes": [".tmp", ".part"]
  }
}
```

| Field | What it does |
| --- | --- |
| `stable_scans` | How many looks in a row must show the same file before it is taken, 2 to 64. |
| `after` | `archive`, `delete` or `leave`. |
| `archive`, `error` | Full paths for taken and refused files. Not the folder being watched. |
| `ignore_suffixes` | Names to leave alone while they are being written. |
| `marker_suffix` | Takes a file only once a marker file with this ending is beside it. |

One look takes up to 64 files, and a folder can hold up to 4,096.

Send to a folder:

```json
"files": { "pending_suffix": ".part", "extension": "hl7" }
```

The file is written under the pending name, then renamed.

For `ftps` and `ftp`, the address starts with `ftps://` or `ftp://`. Add `"tls": "implicit"` to `files` for implicit FTPS.

SFTP signs in with a key. For anything else, say so. For a key and a password together:

```json
"ssh": {
  "auth": "key+password",
  "password": { "binding": "lab-sftp-password", "purpose": "sftp-key" }
}
```

`auth` can be `key`, `password`, `keyboard-interactive`, `key+password` or `key+keyboard-interactive`. One-time codes are not supported.

## Mail

Send each message as an attachment:

```json
"mail": {
  "tls": "starttls",
  "from": "results@lab.example",
  "to": ["ward@hospital.example"],
  "subject": "Laboratory result",
  "attachment": "result.hl7"
}
```

Up to 16 recipients. The subject is fixed text, so it never carries patient data.

Collect from a mailbox:

```json
"mail": {
  "tls": "implicit",
  "interval": "1m",
  "take": "attachment",
  "mailbox": "INBOX",
  "on_success": "Taken",
  "on_failure": "Refused"
}
```

`take` is `attachment` or `body`. The last three fields are for IMAP and name its folders. POP3 has no folders: it uses `"delete_on_reject": true` to remove a message the route refuses.

## Databases

Read new rows:

```json
"database": {
  "product": "postgres",
  "name": "lis",
  "statement": "SELECT id, mrn, code FROM results WHERE id > $1 ORDER BY id LIMIT $2",
  "columns": [
    { "name": "id", "kind": "integer", "field": "result.id", "sensitivity": "routing" },
    { "name": "mrn", "kind": "text", "field": "patient.mrn", "sensitivity": "identifier" },
    { "name": "code", "kind": "text", "field": "result.code", "sensitivity": "clinical" }
  ],
  "watermark": "id",
  "start": "0",
  "max_rows": 500,
  "interval": "10s"
}
```

- `product` is `postgres`, `mysql`, `sqlserver` or `oracle`.
- `sensitivity` is required: `identifier`, `demographic`, `clinical`, `financial`, `routing`, `restricted_sud`, `restricted_sud_notes` or `unknown`.
- `max_rows` is 1 to 10,000. Make it larger than the number of rows that can share one watermark value, or reading stops there.

Write one row for each message:

```json
"database": {
  "product": "postgres",
  "name": "lis",
  "statement": "INSERT INTO orders (mrn, placer) VALUES ($1, $2)",
  "parameters": [
    { "name": "mrn", "kind": "text", "field": "PID-3.1", "sensitivity": "identifier" },
    { "name": "placer", "kind": "text", "field": "ORC-2.1", "sensitivity": "routing", "absent": "null" }
  ],
  "max_rows_affected": 1
}
```

`absent` says what an empty field does: `park` the message or write `null`. To call a stored procedure, use its call as the statement and `"rows_affected": "unbounded"` in place of `max_rows_affected`.

## Kafka

```json
"kafka": {
  "topic": "results",
  "group": "ivren",
  "sasl": "scram-sha-512",
  "brokers": ["kafka-2", "kafka-3"],
  "start": "earliest",
  "error_topic": "results-refused"
}
```

`brokers` lists the approved targets of the other brokers. A destination takes `topic`, `sasl` and `brokers`, with a fixed `key`, a `key_field` such as `PID-3.1`, or a `partition`. With none of the three, everything goes to partition 0.

## RabbitMQ

```json
"amqp": {
  "virtual_host": "/",
  "queue": "results",
  "reconnect": "5s",
  "error_routing_key": "results.refused"
}
```

A destination takes `virtual_host`, `exchange` and `routing_key`.

## AMQP 1.0

```json
"amqp1": {
  "address": "results",
  "interval": "5s",
  "error_address": "results.refused",
  "transacted": true
}
```

A destination takes `address`, and `body` as `text` or `bytes`.

## IBM MQ

```json
"ibmmq": {
  "queue_manager": "QM1",
  "queue": "LAB.RESULTS",
  "interval": "5s",
  "error_queue": "LAB.REFUSED"
}
```

A destination takes `queue_manager` and `queue`.

## STOMP

```json
"queue": {
  "virtual_host": "/",
  "destination": "/queue/results",
  "interval": "5s",
  "error_destination": "/queue/refused"
}
```

A destination takes `virtual_host` and `destination`, and `"transaction": true` to send inside one.

## Raw TCP

Listen for a sender:

```json
"source": {
  "name": "Monitor feed",
  "transport": "tcp",
  "address": "tcp://0.0.0.0:7001",
  "plaintext": true,
  "peers": ["10.1.2.15"],
  "tcp": {
    "role": "listen",
    "security": "plaintext",
    "connection": "keep_alive",
    "framing": { "mode": "start_end", "start": "02", "end": "03" },
    "reply": { "stored": "06", "refused": "15" }
  }
}
```

`security` is `tls` or `plaintext` and has no default. Marker bytes are written in hexadecimal.

| Framing | A message ends |
| --- | --- |
| `start_end` | At the end marker |
| `delimiter` | At a separator |
| `fixed` | After a set length |
| `length_prefix` | After the length sent in front of it |
| `close` | When the connection closes |

A destination says what answer counts as delivered:

```json
"tcp": {
  "security": "plaintext",
  "connection": "per_message",
  "framing": { "mode": "length_prefix", "prefix_bytes": 4, "byte_order": "big" },
  "expect": { "reply": "exact", "bytes": "06", "timeout": "10s" }
}
```

## Serial ports

```json
"source": {
  "name": "Analyzer",
  "transport": "serial",
  "address": "COM3",
  "link": "line",
  "serial": {
    "baud": 9600,
    "data_bits": 8,
    "parity": "none",
    "stop_bits": 1,
    "flow": "none",
    "protocol": "astm_e1381"
  }
}
```

`protocol` is `astm_e1381` for laboratory instruments, or `framed`, which takes the same `framing` and `reply` as TCP.

## SOAP

```json
"soap": {
  "version": "1.2",
  "action": "urn:example:submit",
  "namespace": "urn:example:v1",
  "operation": "SubmitResult",
  "carry": "text",
  "element": "message",
  "require_signature": true
}
```

A destination can add a username token:

```json
"username_token": {
  "password": "digest",
  "credential": { "binding": "lab-soap", "purpose": "soap-username-token" }
}
```

`timestamp`, `saml`, `mtom` and `require_signed_reply` are declared in the same block.

## Timer

```json
"source": {
  "name": "Heartbeat",
  "transport": "timer",
  "address": "5m",
  "timer": { "payload": "ping.hl7", "digest": "sha256:…" }
}
```

The address is the interval. It sends the same file every time, with the same control ID.
