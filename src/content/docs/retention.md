# Retention

A retention policy says how long each kind of record may be kept. The engine will not start until one is active, because it needs a review window for messages it could not deliver.

## The policy that ships

`ivren-hospital-default` declares:

| Record | Period |
| --- | --- |
| Failed messages | 30 days, then review and delete |
| Clinical message archive | 7 years |
| Operational events | 90 days on the engine, a year in reporting |
| Security audit | 6 years, then archived |
| Diagnostic logs | 30 days |

It applies only once someone activates it. Check it against your own obligations first.

> A policy is a declaration. Activating one deletes nothing and does not make the disk hold more. The Messages screen shows how many days the engine's own archive covers.

## Activate or roll back

On **Retention**, press **Activate** beside the policy and confirm. **Roll back** returns to the one before. Only owners and administrators can, and both are recorded.

## Use your own

Press **Install policy** and choose the reviewed file, or:

```shell
ivren retention install -policy policy.json
```

Installing checks and stores it. It still has to be activated in the console.
