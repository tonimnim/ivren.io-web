# Credentials

A credential is what a route uses to sign in to another system. Credentials live on the **Credentials** card in Settings. Each is entered once, sealed on this computer and never shown again, to any role.

## Which kind to choose

| The other system asks for | Choose |
| --- | --- |
| A bearer token on each request | API token |
| A username and password over HTTP | Username and password |
| OAuth client credentials | Client ID and secret |
| SMART Backend Services | A key Ivren generates; you register its public half |
| An SSH key or password | SFTP key or SFTP password |
| Mutual TLS | Client certificate |
| A username token in SOAP | SOAP username token |
| A state immunization registry login | State registry login |

There are also logins for FTPS, mail, message brokers, Kafka and databases. An HTTPS or SOAP source needs a **TLS server identity**, the certificate Ivren presents to senders.

## Add one

1. In Settings, press **Add credential** and choose the kind.
2. Give it a name. Routes and targets refer to it by that name.
3. Fill in what the other system gave you.

A token URL must be an `https` address.

## Keys and certificates

For an SFTP key, choose **Make one here**. Ivren makes the pair, seals the private half and shows the public half to give to the server's administrator. For a client certificate, Ivren makes the key and shows a certificate request. The other side signs it, and you attach what they return with **Attach certificate**.

A private key never leaves the computer and never passes through the browser.

## Change one

- **Replace secret** enters a new password, token or client secret.
- **Edit** changes a client ID, token URL or scope.

For a credential the engine exchanges for a token, the new value is tried first. If the token server accepts it, the engine uses it at once, with no restart. If it is refused, nothing changes. Other credentials take effect when the engine is stopped and started. The message after each change says which applies.

## Rotate a signing key

1. Press **New key**. A spare is made beside the current key, which stays in use.
2. Register the new public key with the other system. It can take some hours to work there.
3. Press **Switch to spare**. The engine tries it first, and moves over only if it is accepted.
4. Press **Delete spare** once the old key is retired.

## Remove one

Remove is refused while a route or target uses the credential, and says which. If a route names a credential that is not on the card, the engine will not start until it is added.

## Who can manage them

Owners, administrators and engineers. Operators and auditors can see which credentials exist and what uses them, never the secret.
