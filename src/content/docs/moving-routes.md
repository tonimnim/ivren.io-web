# Moving routes to production

Build and test routes on a test installation, then move them as one signed bundle. The bundle carries the routes and the maps, code tables, contracts and consent policies they use. It never carries credentials or messages. A route that reports to a state registry or runs a program cannot travel in a bundle, and is moved by hand.

## Declare each installation

Each installation has an `environment.json` in the engine's state folder. Both use the same parameter names, with their own values.

```json
{
  "schema": "ivren.environment/v1",
  "name": "north-general-prod",
  "class": "production",
  "parameters": {
    "namespace": "north-general",
    "lab_address": "10.1.4.20:2576",
    "lab_target": "lab-prod"
  },
  "senders": {
    "adt_to_lab_senders": ["10.1.2.15"]
  }
}
```

An installation whose file cannot be read counts as production. One with no file at all does not, so any engineer can apply changes there, and it cannot take bundles. Write the file on both.

Names are lowercase letters, digits and `_`, starting with a letter. When a route is exported, its list of senders is named after the route, so `adt-to-lab` needs a list called `adt_to_lab_senders` in production's `senders`.

## Trust the test installation

On test, run `ivren routes environment -state $state`. It prints the installation's ID and bundle key. Add them to production's file:

```json
"trust": [
  {
    "name": "north-general-test",
    "install": "<installation ID>",
    "key": "<bundle key>"
  }
],
"second_person": true
```

`second_person` is on for production unless you turn it off. A bundle from an installation that is not trusted is refused.

## Export and import

1. On test, open **Routes**, then **Bundles**. Tick the routes, add the change ticket number and press **Export**.
2. On production, press **Bundles**, then **Import**.
3. Read what would change. Production's own values are already filled in.
4. Press **Plan**, to rehearse the bundle on production's recorded traffic.
5. A second person, an owner or administrator who neither exported nor imported it, approves.
6. An owner or administrator presses **Apply**. Approve and Apply each ask for a fresh authenticator code.

> Messages still queued on a route that changes move to [Dead letters](/docs/queues-and-dead-letters) when the engine starts again, on Apply and on Roll back. Let the queues empty first, or replay them afterwards.

Or from a prompt:

```shell
ivren routes export-bundle -state $state -actor NAME -routes adt-to-lab -ticket CHG-1042 -o adt.bundle
ivren routes import-bundle -state $state -actor NAME adt.bundle
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

## If it is refused

Every reason is listed and nothing is staged. The usual ones are a parameter or sender list production does not declare, a target it does not have, or a file changed after export. Export itself is refused when a route holds an outside address, target or credential that no parameter covers, and each one is listed.

If production's routes change after an import, import the bundle again. A bundle can be up to 8 MB. To see what is staged:

```shell
ivren routes bundles -state $state
```

## Roll back

**Roll back** returns each route the bundle carried to the version before it. If any of them has changed since, nothing is rolled back and the changed ones are named.

## Trace a change

Every bundle is named by its digest. The export is in the test installation's audit trail, and the import, approval, apply and rollback are in production's, with the same digest.
