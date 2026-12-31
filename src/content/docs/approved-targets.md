# Approved targets

Ivren delivers to another machine only if that machine is an approved target: a system someone has named, pinned and given a reason for. Both ends are checked on every connection, before any message is written.

## Add a target

On **Targets**, press **Add target** and give:

| Field | What it is |
| --- | --- |
| Name | What routes refer to. |
| Environment | Local, sandbox, test, staging or production. |
| Server name | The host in the route's address. |
| Addresses | Each IP address and port Ivren may connect to. |
| Certificate | The SHA-256 fingerprint of the certificate the server presents. For SSH, this is **Host key**. |
| May send | What the target allows, such as HL7 over MLLP, an HTTPS post or an SFTP upload. |
| May read | What Ivren may fetch from it, such as a database query or an SFTP collection. |
| Credential | What Ivren signs in with, if anything. |
| Client certificate | What Ivren presents, if the server asks for one. |
| Reason | Who approved it, and why. |

Saving needs the owner, administrator or engineer role and a fresh authenticator code.

## Read a server's address and certificate

Type the server name and port and press **Read from server**. Ivren shows the addresses the name resolves to and the fingerprint of the certificate presented, with who issued it and when it ends. For SFTP it shows the SSH host key.

Reading trusts nothing. It shows what a server on the network answered, so check the fingerprint with the other system's team before you save.

## Before you change a target

> A change applies at the engine's next start. Messages still queued at that start move to Dead letters, and every production approval ends.

1. Let the queues empty.
2. Save the change.
3. Prepare and approve each [production target](/docs/production-delivery) again.
4. Stop and start the engine.

The Targets screen says whether the running engine started under what the screen shows.

## If a certificate changes

Delivery stops rather than sending to a system nobody approved. The messages wait in the queue. Check the new certificate with whoever runs the server, approve it in the target, then stop and start the engine. The messages that were waiting move to Dead letters at that start. Replay them from there.

## SFTP host keys

An SFTP server's key is approved twice, and both must match: in the target's **Host key** field, and under **SFTP host keys** on the same screen.

## Certificate authorities

| List | What it decides |
| --- | --- |
| Mail roots | Which authorities a mail server's certificate must chain to. With none listed, this computer's own are used. |
| SOAP roots | Who may sign a SOAP request or issue a SAML assertion to a route. |
| Target roots | Extra authorities for partners that use a private one. The pinned certificate still applies. |

## Check a target without sending

```shell
ivren probe -target targets.json -id lab-test
```

`probe` says whether an operation would be permitted, at which addresses and under which limits. It opens no connection. It refuses a file that lists any production target, so keep test targets in a file of their own for it.
