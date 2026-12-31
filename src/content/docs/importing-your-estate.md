# Importing your estate

Ivren reads the configuration export of the engine you run today and draws every interface in it. The files are read on your computer. Nothing is uploaded, and no licence is needed.

## What it reads

| You run | Give Ivren |
| --- | --- |
| Mirth Connect, Open Integration Engine or BridgeLink | One channel export, or a folder of them |
| Iguana 6 or IguanaX | The export folder, with its Lua projects and `.vmd` files |
| Cloverleaf | One site's `NetConfig`, or the site's folder |
| Rhapsody | An `.rlc` export, a configuration `.xml`, or a folder of them |
| OpenMRS or KenyaEMR | The running server, or a saved snapshot of it |

Cloverleaf and Rhapsody do not publish how their files are written, so parts of a real export may be listed as not mapped, each with its reason. OpenMRS is an inventory of what the server holds, not a migration.

Other engines cannot be imported. Rebuild those interfaces as [routes](/docs/routes), or [send us a redacted export](/docs/moving-from-another-engine).

What carries over from each one is in [Moving from another engine](/docs/moving-from-another-engine).

## Export from Mirth

1. Open the **Channels** view.
2. Select the channels. `Ctrl+A` selects them all.
3. Right-click, choose **Export Channel**, and pick a folder. Each channel becomes one `.xml` file.

## Import in the console

On **Overview**, choose **Import a channel export**, or drop the files anywhere on the screen. Once something is imported, the **Import** button at the top does the same.

- A dropped folder takes its `.xml` files only: up to 1,000 of them, 8 folders deep.
- For a Cloverleaf `NetConfig` or a Rhapsody `.rlc`, drop the file itself, not its folder.
- For Iguana with Lua, use the command below. The console does not read `.lua` or `.vmd` files.
- One import holds up to 64 MiB.

Owners, administrators and engineers can import. Each import is kept, encrypted, as a dated snapshot, and the newest is the estate the other screens show.

To look around first, choose **Explore with sample data**. It loads seven made-up channels, one of them broken on purpose.

## Import from a prompt

```shell
ivren import ./export -o estate.json -name "North General" -site north-general
```

It never replaces an existing file. One import is one engine, so a folder that holds several Cloverleaf sites is refused: import each site's folder with its own `-site`.

It prints every interface with its source and destinations, what it read but could not map, and how many findings there are. Compare that list with what you know the engine runs before you rely on it.

## Import from OpenMRS

```shell
ivren import -openmrs https://emr.example:8443/openmrs -login-stdin -snapshot-out snapshot.json -o estate.json
```

Type the username and the password, one on each line. Add `-ca FILE` if the server uses its own certificate.

Ivren reads modules, locations, encounter types, identifier types, forms, concepts, settings and the FHIR capability statement. It never asks for a patient, an encounter or an observation.

The snapshot can be imported again later with no server: `ivren import snapshot.json`.

## Keep history from a prompt

`-history-dir DIR` with `-history-key-file FILE` adds each import to an encrypted history folder. Both are needed. The key file holds your own 32-byte key. After changing keys, name the old one with `-history-old-key-file`.

## When a file cannot be read

A damaged file becomes a finding, and the rest of the import carries on. Overview lists each finding with its file and what was wrong. At a prompt you see how many there were of each kind.

Passwords found in an export are removed on import and reported, so you can change them.

## Next

See what the import tells you in [Understanding your estate](/docs/estate-tools), or start [moving from another engine](/docs/moving-from-another-engine).
