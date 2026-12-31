# Delivering to production

The engine delivers to a production system only after two people have agreed: one prepares the target and a different one approves it. A paid licence must be in force.

## Approve a target

1. On **Targets**, add the system with the environment set to production.
2. On **Engine**, in the **Production delivery** card, someone who manages routes presses **Prepare**.
3. A different person, an owner or administrator, presses **Approve**. They must have signed in with an authenticator code in the last 12 hours.
4. Stop and start the engine.

If the link has no encryption, the approver must also tick that nothing on it is encrypted. For plain FTP, that includes the account's password.

## Which transports

Production targets can be reached by MLLP, HTTPS, SOAP, database, Kafka, TCP, ASTM and plain FTP. The other transports deliver to local, sandbox, test and staging targets.

## When an approval ends

- When anything on Targets changes, even an unrelated test target. The card then shows **Document changed**.
- After a year.
- When someone presses **Revoke**.

> While a production target has no approval, the engine does not start, so every route stops, not only the ones that use it. A running engine carries on until it is next stopped.

Approve the target again to start, or remove it. From a prompt, `ivren engine run` needs the approvals file too: add `-production-approvals`. Any change on Targets moves messages still queued to [Dead letters](/docs/queues-and-dead-letters) at the next start, so let the queues empty first.

If a licence lapses, approved production delivery continues on the routes already deployed.
