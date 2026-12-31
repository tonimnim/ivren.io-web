# Transports

A transport is how a route receives or sends messages. A route names one for its source and one for each destination. `ivren transports` prints what your build can do.

## The list

| Transport | Receives | Sends | Used for |
| --- | --- | --- | --- |
| `mllp` | yes | yes | HL7 v2 between hospital systems |
| `http` | yes | yes | Posts without TLS; sends only to this computer |
| `https` | yes | yes | Posts over TLS: FHIR servers, APIs, HL7 over HTTPS |
| `file` | yes | yes | Folders on this computer |
| `sftp` | yes | yes | Files on an SSH server |
| `ftps` | yes | yes | Files over FTP inside TLS |
| `ftp` | yes | yes | Plain FTP, unencrypted |
| `smtp` | no | yes | Sending mail |
| `imap`, `pop3` | yes | no | Reading a mailbox |
| `soap` | yes | yes | SOAP 1.1 and 1.2, with WS-Security |
| `queue` | yes | yes | STOMP 1.2 message brokers |
| `amqp` | yes | yes | RabbitMQ (AMQP 0-9-1) |
| `amqp1` | yes | yes | AMQP 1.0, which JMS brokers speak |
| `ibmmq` | yes | yes | IBM MQ, through its REST messaging API |
| `kafka` | yes | yes | Kafka 3 and 4 |
| `database` | yes | yes | PostgreSQL, MySQL, MariaDB, SQL Server, Oracle |
| `tcp` | yes | yes | Raw sockets without MLLP |
| `serial` | yes | yes | A serial port on this computer |
| `astm` | yes | yes | Laboratory instruments |
| `route` | yes | yes | Handing a message to another route |
| `timer` | yes | no | A fixed message on a schedule |
| `sink` | no | yes | Accepting a copy and sending it nowhere |
| `program` | no | yes | A sandboxed WebAssembly module |

[Databases and brokers](/docs/databases-and-brokers) and [Laboratory instruments](/docs/laboratory-instruments) have their own pages. [Transport settings](/docs/transport-settings) has an example of each one.

## What leaves the machine

Plain `http`, `file` and `serial` destinations stay on this computer. Everything else reaches another machine only through an [approved target](/docs/approved-targets).

Delivery goes over TLS or SSH, with four exceptions: `ftp`, and `mllp`, `tcp` and `astm` links declared plaintext. Those are used only when the target says plaintext as well. Nothing falls back to an unencrypted connection by itself.

## Files

A file source reads the `inbox` folder inside the folder you name. A file dropped beside `inbox` is never read.

| Folder | What is in it |
| --- | --- |
| `inbox` | Files waiting to be read, once a second, in name order |
| `done` | Files the route took. Ivren never deletes them |
| `parked` | Files that failed five times, each with a `.reason` file |

Write each file under a name ending in `.tmp`, then rename it when it is complete, so Ivren never reads half a message. A file can be up to 8 MB.

A file destination does the same for whoever reads its folder. It makes the folder if it is missing, and names each file after the time it was written. The folder must be on this computer, not a network share.

## HTTP and HTTPS

A source takes one message per `POST`.

**HL7 v2 routes** accept `application/hl7-v2`, `x-application/hl7-v2+er7` and `text/plain`, and answer with the same acknowledgement an MLLP source sends.

| Status | Meaning |
| --- | --- |
| 200 | Stored (`AA`), or refused by the route (`AR`) |
| 400 | The body is not one HL7 v2 message |
| 415 | A content type or character set it does not take. Characters can be US-ASCII, UTF-8 or ISO 8859 |
| 429 or 503 | The store cannot take it now (`AE`); send it again |

**FHIR and JSON routes** accept `application/fhir+json` or `application/json`. A FHIR route also takes FHIR XML.

| Status | Meaning |
| --- | --- |
| 202 | Stored |
| 422 | Refused by the route |
| 429 or 503 | The store cannot take it now; send it again |

Both answer 404 for a wrong path, 405 for anything but `POST`, and 413 for a message that is too large.

A destination counts any 2xx answer as delivered. It does not follow redirects, and waits up to 60 seconds. Other answers are in [Queues and dead letters](/docs/queues-and-dead-letters).

## SFTP, FTPS and FTP

SFTP signs in with a key unless the route says otherwise. Passwords, and a key plus a password, are supported. A password is sent only after the server's host key has matched.

FTPS supports explicit and implicit TLS and protects the data connections too. Plain FTP sends the password and every file readable on the network. Use SFTP or FTPS wherever the server offers one.

## SOAP

A destination can send, and a source can require, a timestamp, a username token, a SAML assertion, an RSA-SHA256 signature and an MTOM attachment. SHA-1 signatures and encrypted message bodies are not supported.

## Programs

When a map cannot express the work, a route can hand a copy to a WebAssembly module. See [Programs](/docs/programs).

## Tested against

The transports that talk to a server have been run against real server software in a lab on one machine, not yet against a hospital's production systems. Serial and ASTM have not been tried with a real instrument.
