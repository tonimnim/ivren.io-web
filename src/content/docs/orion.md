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

It sees only what your own role can open. It can suggest three things, each as a card you act on or dismiss:

| Suggestion | What you do | Who can |
| --- | --- | --- |
| Start or stop the engine | **Approve** | Owner, administrator, engineer, operator |
| A route change | **Open in the route editor**, then plan and apply it | Owner, administrator, engineer |
| A whole new interface | **Open in New interface**, then check, plan and apply it | Owner, administrator, engineer |

## What it can look at

- The engine, queues, routes, alerts, dead letters, and one message's journey.
- Traffic by the hour for up to 31 days, drift and shadow runs.
- Interfaces, and what a change to one would affect.
- Most console screens, as your role sees them.
- Ivren's help, and notes on how 28 common systems connect, such as Epic, Oracle Health, MEDITECH, OpenMRS and DHIS2.

It cannot open the Messages, Patient identity, HIE documents, Claims, Consent, Receipts, Access or Console screens.

## What leaves the machine

Your question, the conversation so far, what you asked Orion to remember, and what it looked up: names, counts, settings and, for people who manage routes, the routes themselves with their addresses. Message content never does, and neither do passwords or keys.

Every question is checked on your computer first, and a pasted HL7 message is refused.

> The check cannot recognise a name typed in a sentence. Do not type a patient's name or number.

Orion can read public pages from standards bodies and agencies, such as HL7, IHE and the CDC. Only the page's address is sent.

Owners, administrators, engineers and registrars can ask about one message by its route and control ID, after a fresh authenticator code. Orion then describes its structure: which fields are filled and their shape. The only values it is given are ones that describe the message, such as its type, version, sending system, test codes and result status.

## What it needs

A paid licence, activated online. Ivren provides the model, so there is no key to bring. An air-gapped machine runs without Orion.

Every role but `revenue` can use it. There is no switch to turn it off for everyone. On a machine that was activated offline, or that has no paid licence, it does not answer.

| Limit | |
| --- | --- |
| A question | 2,000 characters |
| A conversation | 100 questions |
| Conversations kept | 500 for each person |
| Things it remembers | 100, forgotten after 90 days unused |

Each plan has a monthly allowance. **Settings**, **Orion**, shows how much is used. It renews on the first of the month.

## Conversations and memory

Conversations are kept on your computer, sealed, and only you see yours. One nobody has used for 180 days is deleted. Ask Orion to remember something and it will. **Memory**, in the conversation list, shows what it keeps and lets you forget any of it.

## Use its lookups from another tool

An AI tool on the same computer that speaks the Model Context Protocol can use the same read-only lookups. An administrator issues a grant, and it reaches only what the grant allows:

```shell
ivren orion grant add -name helpdesk -role operator -actor NAME -engine-state $state
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

Then add it to the tool's configuration:

```json
"ivren-orion": {
  "command": "ivren",
  "args": ["orion", "mcp", "-engine-state", "DIR", "-estate", "estate.json"],
  "env": { "IVREN_ORION_GRANT": "<token>" }
}
```

Or serve it on this computer, for a tool that connects by address:

```shell
ivren orion mcp -http 127.0.0.1:8765 -engine-state $state
```

The tool connects to `http://127.0.0.1:8765/mcp` and sends the token as `Authorization: Bearer <token>`. It answers only on this computer, for the Windows account that issued the grant. `-estate` adds questions about an imported estate. `-proposals` on the grant lets the tool suggest starting or stopping the engine. A person still approves it.

```shell
ivren orion grant list -engine-state $state
ivren orion grant revoke -name helpdesk -actor NAME -engine-state $state
```

The token is shown once. Every session and lookup is recorded, and revoking the grant stops it.
