# The engine

The engine receives messages on your routes, keeps them in its queues and delivers them. It is its own process: it keeps running when you close the Ivren window.

## Start and stop

Use **Start** and **Stop** on the Engine screen. Owners, administrators, engineers and operators can. Stopping finishes what the engine is holding, and anything it accepted stays queued for the next start.

## Why it will not start

| Reason | What to do |
| --- | --- |
| No routes | Create the [starter route](/docs/your-first-route). |
| No active retention policy | Activate one on Retention. |
| A port is in use | Stop the other program, or change the route's port. |
| A route listens to other machines but names no senders | Add its senders. |
| A route names a missing credential | Add it on the Credentials card. |
| A target or its approval changed | Prepare and approve the production target again. |

The Engine screen shows the reason in the engine's own words.

## Automatic start

On a desktop, the engine starts when you sign in to Windows and whenever Ivren opens. It runs only while someone is signed in.

## Run as a Windows service

On a server, run the engine as a service. It then starts with Windows, needs nobody signed in, and is restarted by Windows if it fails.

1. Activate Ivren and create its routes.
2. Open **Engine** as an owner or administrator and choose **Run as a Windows service**.
3. Enter a fresh authenticator code, and approve the Windows prompt.
4. Close Ivren and open it once more.

On Windows Server the installer offers this and it is on by default.

- The service runs as its own account, `NT SERVICE\IvrenEngine`, not as SYSTEM.
- Its state moves to `ProgramData\Ivren\engine`.
- After a failure Windows restarts it after one minute, then two, then five.

## Open Ivren on a server

Open a prompt as the Windows account that runs the console, and type:

```shell
ivren ui
```

It prints the console's address, which answers only on the server itself. On a server with no browser, reach it from your own computer through SSH port forwarding.

## Protect the disk

The service's copy of the root key is protected by the server's own secrets, so encrypt the disk: use BitLocker with a TPM on the system drive and the drive that holds the engine's state. The Engine screen warns when the last check did not find it.

## When the disk fills up

Below a free-space reserve, 512 MB by default, the engine answers new messages `AE` so senders keep them. It raises an alert, keeps delivering, and takes messages again by itself once there is room.

## Updates

The installer stops the engine, updates it and starts it again. For a service, if the new version does not answer within two minutes, the old one is put back.

You cannot run an older release on state a newer one has written. It refuses to start and changes nothing. [Back up](/docs/backup-and-restore) before a major update.

## Commands and the state folder

The engine keeps its queues, routes and records in one folder. Commands that work with the engine need to be told which, with `-state`. Without it they look for a folder called `.ivren/engine` where you are standing, and do not find the installed engine.

| The engine runs | Its folder |
| --- | --- |
| On a desktop, for the person signed in | `%LOCALAPPDATA%\io.ivren.console\engine-state` |
| As a Windows service | `%ProgramData%\Ivren\engine` |

In PowerShell, name it once and use it in each command in these docs:

```powershell
$state = "$env:LOCALAPPDATA\io.ivren.console\engine-state"
ivren engine status -state $state
```

On a Linux server, run `sudo ivrenctl` in place of `ivren` and leave `-state` out. See [Install on a Linux server](/docs/linux-server).

For a Windows service, use `"$env:ProgramData\Ivren\engine"` instead. Only administrators and the Windows account that set the service up can open that folder. `ivren service engine status` says how the service itself is doing.

## The service from a prompt

From an administrator prompt, with the console closed:

```powershell
ivren service engine install -state $state -actor NAME
ivren service engine remove -actor NAME
ivren service engine disk
```

`disk` checks BitLocker again. A check older than 30 days counts as not done. The service writes its log to `engine.log` in its folder.

`ivren engine stop` with no route name stops the whole engine.
