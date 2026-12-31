# Backup and restore

A backup is one encrypted file with what the engine needs to carry on elsewhere: queues, dead letters, the message archive, routes, credentials, receipts, the audit trail, accounts and the licence. Neither command needs a licence.

> Some of the console's own work is not in it: the imported estate and its history, Fleet sites, loaded code releases, assisted mapping drafts, safety files and FHIR facade settings. Keep the engine exports and release files, so that you can load them again.

## Make a key

```shell
ivren backup key -o backup.key
```

> Whoever holds a backup and its key can read everything in it, patient messages included. Keep the key away from the backups. If you lose it, the backup cannot be opened by anyone.

## Take a backup

On Windows, close the console first. The engine can keep running: it pauses intake only while its queue is read.

```shell
ivren backup create -state $state -key backup.key -o ivren-2027-01-15.backup
ivren backup verify -key backup.key ivren-2027-01-15.backup
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder).

`verify` checks every file against the list inside the backup.

While the engine runs, the engine itself reads the key and writes the backup. If it runs as a service, the service's account needs access to both paths.

## Every night

Ivren does not schedule backups itself. Run `ivren backup create` from Task Scheduler with full paths, `-state` included, each to a file named by date, and delete all but the newest few. Copy them to another machine. On Linux, use a systemd timer or cron, and folders the `ivren` user can write to.

## Restore

1. Install Ivren on the new server.
2. Stop the engine and close the console.
3. Restore:

```shell
ivren restore -state $state -key backup.key ivren-2027-01-15.backup
```

4. Activate the licence again. A licence is tied to its machine.
5. Start the engine. Messages that were queued when the backup was taken are delivered.

Restore checks the whole backup before it writes anything, and refuses one from a newer Ivren. It needs an empty installation, or `-overwrite`, which moves what is there aside, to a folder ending in `.before-restore-` and the time, instead of deleting it.

Messages taken in after the backup are not in it. Messages delivered since the backup may be sent again.

## Take the archive with you

`ivren continuity export` writes archived messages to a folder that can be read without Ivren, with an index and a signed manifest. The engine must be stopped.

```shell
ivren continuity export -state $state -out ./export -from 2027-01-01 -until 2027-02-01 -actor NAME
```

It holds what the archive still has, which is 90 days or 4 GB. `-until` is not included, and `-route` takes one route only. If part of the period could not be read, it exits with 4 and the manifest says which.

To check an export later, note the public key now:

```shell
ivren continuity key
ivren continuity verify -dir ./export
```

The export is plain clinical data. Protect it as you would the messages.
