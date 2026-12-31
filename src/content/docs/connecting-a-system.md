# Connecting a system

The order of work for any system, whichever way messages flow.

1. Find out what the other system speaks, and get its interface specification and a test environment.
2. If Ivren has to sign in to it, add a [credential](/docs/credentials).
3. If Ivren delivers to it on another machine, add an [approved target](/docs/approved-targets).
4. Build the [route](/docs/routes) and let the [plan](/docs/planning-a-change) rehearse it.
5. Test with synthetic messages, then in the other system's test environment.
6. Try it on real traffic with a [shadow run](/docs/shadow-and-cutover).
7. Approve [production delivery](/docs/production-delivery), which takes two people.

## What to ask the other team for

- The interface specification.
- The HL7 version, message types and trigger events, or the API and its version.
- A test environment: host and port, or base address.
- How the connection is secured: TLS and the certificate they present, or a VPN.
- How each side signs in.
- How they acknowledge a message, and what they do after an error.
- The sending and receiving application and facility names they expect.
- The code sets they use for orders, results and locations.
- Sample messages that name nobody real.
- A named contact for testing and go-live.

## Receiving HL7 from another machine

A source listens only on the address it names. To take messages from another machine, name an address of this computer that the sender can reach, or `0.0.0.0` for every interface.

```json
"source": {
  "name": "Ward ADT feed",
  "transport": "mllp",
  "address": "0.0.0.0:2575",
  "plaintext": true,
  "peers": ["10.1.2.15"]
}
```

- `plaintext` is required because MLLP arrives unencrypted. Without the word, the route is refused.
- `peers` names who may connect, as IP addresses or ranges such as `10.1.2.0/24`. A connection from anywhere else is closed before a byte is read. A route that listens off this computer and names nobody does not start.
- To change the list without opening the file, press **Senders** on Routes. It takes up to 64 entries. The engine reads it at its next start.
- To let every sender in on purpose, write `"peers": ["any"]`. It is recorded at every start, and the console keeps warning about it.

If the sender can post HL7 over HTTPS, use an `https` source instead. It takes the same messages inside TLS.

From a prompt, this replaces the whole list:

```shell
ivren routes allow-senders -state $state adt-to-lab 10.1.2.15 10.1.3.0/24
```

The network and the machine's firewall must also let the sender through to that port.

## Sending HL7 to another machine

The destination must name an approved target.

- **With TLS**, the target pins the receiver's certificate. Prefer this wherever the receiver can do it.
- **Without TLS**, for receivers that have none, say so in both places. Turn on **No TLS (plaintext)** on the target, and set `"plaintext": true` on the destination.

```json
{
  "key": "lab",
  "name": "Laboratory system",
  "enabled": true,
  "transport": "mllp",
  "address": "10.1.4.20:2576",
  "target": "lab-test",
  "plaintext": true
}
```

A plaintext destination is an IP address, not a name. Every message then crosses the network unencrypted, and nothing proves who answered, so agree it with the hospital first.

## Receivers that make the connection themselves

Some systems always open the connection, even when they are the one receiving. In **Edit routes**, open **Receivers**, choose the destination and turn on **Receiver connects to Ivren**. Give the address Ivren listens on and the receiver's IP address. A receiver on another machine also needs an approved target that allows **HL7 over MLLP, receiver connects**. The same as it looks in the route file:

```json
"address": "0.0.0.0:2776",
"target": "ward-system",
"plaintext": true,
"listen": { "peers": ["10.1.2.3"] }
```

On that target, the address is the receiver's IP address with the port Ivren listens on. One receiver can be connected at a time. After 10 minutes with nobody connected, an alert is raised. While nobody is connected the messages wait, and no delivery attempt is used.

This has been tested against a stand-in receiver, not a vendor's system.

## Senders that ignore the reply

Some systems count any reply as delivered and never send the message again. For those, turn on **Sender takes any reply as delivered** under **Senders**. Ivren then acknowledges only what it has kept, and closes the connection without replying when it cannot store a message.

## Connecting to a FHIR server

Add a credential and an approved target for the server, and a second target that allows **Token request** if its [token server](/docs/approved-targets#token-servers) is on another host. Then send with an HTTPS destination and a map. See [FHIR](/docs/fhir).
