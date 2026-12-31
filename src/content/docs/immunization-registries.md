# Immunization registries

A route can report to a state immunization registry through a state pack: a signed file with that state's rules, the shape its web service expects and the sign-in it needs.

> Ivren ships draft packs for California, Florida, Michigan, Minnesota, New York, Texas and Wisconsin. They are unsigned, and no state has certified them. Check a pack against the state's current guide and your onboarding papers before you sign it.

The rules in the California, Minnesota, New York and Texas drafts were checked against each state's published guide on 18 November 2026. The other three were not.

## Start reporting

1. Complete the state's onboarding. You need its endpoint, a login and your facility identifier.
2. See what each draft covers and what it leaves unverified:

```shell
ivren mandated pack list -json
```

| State | Pack |
| --- | --- |
| California | `us-ca-cair2` |
| Florida | `us-fl-flshots` |
| Michigan | `us-mi-mcir` |
| Minnesota | `us-mn-miic` |
| New York | `us-ny-nysiis` |
| Texas | `us-tx-immtrac2` |
| Wisconsin | `us-wi-wir` |

3. Make a key, once, and sign the pack with it:

```shell
openssl genpkey -algorithm ed25519 -out key.pem
```

```shell
ivren mandated pack sign -pack NAME -key key.pem -endpoint URL -o ./packs
```

4. Pin it. This prints what to add to the route, and which login and certificate it needs:

```shell
ivren mandated pin -pack FILE -signer-key FILE -facility ID
```

5. Save three files in a `mandated` folder beside the route document: the pack under its own name, the profile `pin` wrote, and your public key.
6. Add the login on the Credentials card as a **State registry login**, and a client certificate if the state asks for one.
7. Add the endpoint as an [approved target](/docs/approved-targets) that allows **Public health submission**.
8. Test in the registry's test environment first.

## A message that fails the rules

It is held and never sent. The hold records which rule failed and where, and the message waits in Dead letters for someone to correct it.

## The month's record

**Submissions** shows, for each registry, how many messages were submitted, accepted, rejected, failed or left unanswered, and whether each has a receipt.

```shell
ivren mandated monthly -state $state -month 2027-01 -actor NAME
```

It exits with 1 if any submission has no receipt.

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

These counts are evidence of what was sent and answered. They are not a finding that a programme's requirements are met.
