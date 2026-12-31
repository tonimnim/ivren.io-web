# Testing with synthetic data

Ivren makes synthetic patients whose messages agree with each other on the record number, the visit and the times. They name nobody real.

## From the console

On an enabled route that receives over MLLP or from a folder, open **Send test**. Choose one admission, a whole stay, or a stay with an edge case:

- Child patient
- Emergency admission
- Duplicate record
- Cancelled order
- Changed order
- Critical result
- No address
- Very long name
- Special characters
- Optional fields empty
- Required fields empty

## Run a sample hospital

**Run a sample hospital** sends a stay every 15 seconds while the console is open. It is offered only on a route whose every destination is a folder on this computer, so nothing leaves the machine. It stops after three failed sends, and when you apply a route change.

## Generate files

```shell
ivren journey generate -seed "march test" -count 50 -edges all -out ./journeys
```

The same phrase always gives the same journeys. The files sort in the order a hospital would send them, so you can drop them into a file route's folder. `journeys.json` lists each stay's record number, visit and messages. `ivren journey edges` prints the names `-edges` takes, for when you want only some.

## Check that a file is synthetic

```shell
ivren journey check messages.hl7
```

Name files, not a folder. It exits with 0 when every message is marked synthetic and 1 when one could pass for a real patient's. Every generated message is flagged as a test, uses synthetic application and facility names, and has identifiers that start with `SYN-`.

## Give a vendor a self-test kit

`ivren kit issue` writes one signed file for one interface. The vendor runs it over their own messages, offline, before they send you the first one. The result is a list of specific disagreements with their positions. It is not a certification.

1. Make a signing key, once:

```shell
openssl genpkey -algorithm ed25519 -out kit-key.pem
openssl pkey -in kit-key.pem -pubout -out kit-key.pub
```

2. Write what you expect as a profile. Its shape is the `hl7v2_profile` part of a [data contract](/docs/data-contracts).
3. Issue the kit. The interface's ID is in the estate file:

```shell
ivren kit issue -estate estate.json -interface ID -profile adt.profile.json -signing-key kit-key.pem -version 1.0.0 -o vendor.kit
```

4. Send the vendor `vendor.kit` and `kit-key.pub`. They run:

```shell
ivren kit run -kit vendor.kit -issuer-key kit-key.pub -in ./messages -o result.json -ack ./acks
```

5. Check what they send back. You need the result and the messages they used:

```shell
ivren kit verify -kit vendor.kit -issuer-key kit-key.pub -result result.json -in ./messages
```

Only the interface's name and direction leave your estate, and `-label` changes the name. `run` exits with 0 even when there are disagreements, unless they add `-strict`.
