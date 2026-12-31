# TLS and certificates

## Sending

Delivery to another machine goes over TLS 1.2 or later, or over SSH for SFTP. An unencrypted link has to be declared: on the target and the route for MLLP, TCP and ASTM, and on the target for plain FTP. The approved target records the address and the certificate the other system presents, and both are checked on every connection before any message is written.

## Receiving

HTTPS and SOAP sources, and a TCP source set to TLS, present this engine's certificate, held as a TLS server identity on the Credentials card. MLLP, HTTP and ASTM sources receive in the clear, so off this machine they must say `"plaintext": true`.

A route's listener does not ask senders for a client certificate in this build. Who may send is decided by the route's list of senders.

## Mutual TLS

When the other system requires a client certificate:

1. On the Credentials card, add a **Client certificate**. Ivren makes the key and shows a certificate request.
2. Send the request to the other system's team to sign.
3. Attach the certificate they return.
4. Choose it as the target's client certificate on Targets.

Ivren presents it only after the server has shown the certificate the target pins. A missing or expired one stops the engine from starting, and so does one set on a database, SFTP or plain FTP target, which cannot use it.

## Expiry warnings

The engine checks the certificates it knows of when it starts and every night at 02:00 UTC. It raises an alert at 30, 14 and 3 days before expiry, and when one has expired. Certificates made to last only a short time are warned about later, so they are not always in alarm. The alert clears when the certificate is replaced.

List them yourself:

```shell
ivren certificates -estate estate.json -all
```

`-all` includes endpoints that use TLS but whose certificate nobody has supplied. They are listed as ones to go and check, never as healthy. To supply one, add `-cert ENDPOINT=FILE`.

## Find what is unencrypted

The **Encryption** screen ranks the feeds that carry data in the clear by what they carry. The same report on the command line:

```shell
ivren posture -estate estate.json -routes routes.json
```

With no import, leave out `-estate` and it reports on the routes alone. Add `-all` for endpoints the configuration cannot settle, or `-json` for a script.

It reads configuration only. No connection is opened and nothing is scanned.
