# Orion

Orion is Ivren's assistant. Open it with the Orion button or **Ctrl+I**, and ask in plain words.

## What to ask

- **About your installation:** "When did the ADT feed last receive a message?" "Why is the lab queue growing?"
- **About Ivren:** "How do I add an approved target?"
- **About healthcare integration:** "What does an A08 carry?"

What Orion says about your installation rests on what it looked up, and the answer lists its sources. A statement no source supports is left out. When it cannot see something, it says it does not know. General knowledge is marked **General guidance**.

It does not give clinical advice.

## What it can do

Orion reads. It never changes anything by itself.

It can suggest starting or stopping the engine, as a card you approve. It can suggest a route change, which opens in the route editor for you to plan. It sees only what your own role can open.

## What leaves the machine

Your question, the conversation so far, what you asked Orion to remember, and the metadata it looked up, such as route names and counts. Message content never does. Every question is checked on your computer first, and a pasted HL7 message is refused. The shield button shows what will be sent.

An engineer or registrar can ask about one message by its route and control ID. Orion then describes its structure: which fields are filled and their shape. The only values it is given are ones that describe the message, such as its type, version, sending system, test codes and result status.

## What it needs

A paid licence, activated online. Ivren provides the model, so there is no key to bring. An air-gapped machine runs without Orion.

## Conversations and memory

Conversations are kept on your computer, sealed, and only you see yours. One nobody has used for 180 days is deleted. Ask Orion to remember something and it will. **Memory**, in the conversation list, shows what it keeps and lets you forget any of it.

## Use its lookups from another tool

An AI tool on the same computer that speaks the Model Context Protocol can use the same read-only lookups. An administrator issues a grant, and it reaches only what the grant allows:

```shell
ivren orion grant add -name helpdesk -role operator -actor NAME -engine-state $state
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

The token is shown once. Every session and lookup is recorded, and revoking the grant stops it.
