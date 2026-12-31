# Laboratory instruments

Ivren takes results from analyzers and sends them orders, using ASTM E1381 framing and E1394 records over a network port or a serial cable.

> ASTM and serial are built and have been tested with a test analyzer, not a real one. Try them with your instrument before relying on them.

## Receive results

The analyzer connects to an `astm` source. Ivren answers each frame, and acknowledges the last one only when the whole message is stored. If it cannot keep a message, the analyzer still has it and sends it again.

## Turn results into HL7

A destination that declares `hl7` receives each result message as an HL7 v2.5.1 `ORU^R01`, and can send it over MLLP like any other. The ASTM route must list `result` as its only type, and the destination names the sending and receiving applications. ```json
"hl7": {
  "sending_application": "ANALYZER",
  "receiving_application": "LIS"
}
```

A result with no order above it, or with a status Ivren does not know, is parked with the reason.

## Send orders

On an HL7 route that carries `ORM^O01` or `OML^O21`, a destination that declares `astm` receives each order as ASTM records. An order with no patient ID, no specimen ID or no test is parked rather than guessed at.

## One line for both directions

Many analyzers use one connection for results and orders. The results route owns the line, and the orders route's destination names it.

```json
{
  "key": "to-analyzer",
  "name": "Orders to the analyzer",
  "enabled": true,
  "transport": "astm",
  "address": "",
  "link": "analyzer-results",
  "store_and_forward": true,
  "astm": { "sender": "LIS" }
}
```

`link` is the key of the results route. On that route's source, `"link": "listen"` means the analyzer connects to Ivren, `"connect"` means Ivren connects to it, and `"line"` is a serial cable. A source that listens on the network also needs `"plaintext": true` and `peers`.

- Orders wait in the queue while the line is down, and go out within about a minute of it coming back.
- When both sides start together, the analyzer goes first.
- An analyzer's query for one specimen is answered from the orders still waiting for it.

An analyzer that takes orders only when it asks for them is not supported yet.

## Serial ports

Name the port, such as `COM3` on Windows, and set the baud rate, data bits, parity, stop bits and flow control. The engine opens each port when it starts, and refuses to start if one cannot be opened.
