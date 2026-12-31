# Install on a Linux server

The `ivren-engine` package runs Ivren on a server with no desktop. The engine is a systemd service, and you open the console from your own computer over SSH.

## Which servers

You need systemd 250 or later, on 64-bit Intel or AMD.

| Release | Status |
| --- | --- |
| Rocky Linux 9 and 10, Debian 13 | Tested |
| RHEL 9 and 10, AlmaLinux 9, Debian 12, Ubuntu 24.04 and 26.04 | Supported, not yet tested by us |
| RHEL 8, Ubuntu 22.04 | Refused: their systemd is too old |

> Use a server with a TPM and an encrypted disk. Without a TPM, root and anyone with a copy of the whole disk can unwrap Ivren's root key, and Ivren says so on the Engine screen.

## Install the package

[Get the package](/download#linux), then on Debian or Ubuntu:

```shell
sudo apt install ./ivren-engine_VERSION_amd64.deb
```

On Rocky, RHEL or AlmaLinux:

```shell
sudo dnf install ./ivren-engine-VERSION-1.x86_64.rpm
```

This creates the `ivren` system user, `/var/lib/ivren` for its state and `/etc/ivren` for its settings. Nothing starts yet.

## Create the administrator

`ivrenctl` runs Ivren's commands as the service does. Use it in place of `ivren` on this server.

```shell
sudo ivrenctl account provision
```

That prints how the root key is protected. Next, run this on its own, type a password and press Enter. Nothing shows as you type, and it stays out of the shell's history:

```shell
read -rs PASSWORD
```

Then create the account, with your organisation's short name and your username:

```shell
printf '%s' "$PASSWORD" | sudo ivrenctl account begin -tenant ORG -principal NAME -password-stdin
```

It shows a secret to add to your authenticator app. Confirm with the six-digit code the app shows, in place of `123456`:

```shell
printf '%s' 123456 | sudo ivrenctl account confirm -tenant ORG -principal NAME -totp-stdin
```

## Open the console

On the server:

```shell
sudo ivrenctl ui -no-browser
```

The console answers only on the server itself, so reach it through SSH. On your own computer:

```shell
ssh -L 7749:127.0.0.1:7749 SERVER
```

Open `http://127.0.0.1:7749`, sign in, then:

1. In Settings, [activate the machine](/docs/licensing-activation).
2. On Retention, activate a [policy](/docs/retention).

Then stop the console with Ctrl+C.

## Add routes and start

1. Write your [route file](/docs/route-file) to `/etc/ivren/routes.json`, and let the service read it:

```shell
sudo chown root:ivren /etc/ivren/routes.json
sudo chmod 0640 /etc/ivren/routes.json
```

2. In `/etc/ivren/engine.env`, set `IVREN_ACTOR` to the name the engine's own acts are recorded under. Options for the engine go in `IVREN_ENGINE_FLAGS`, such as `-target /etc/ivren/targets.json`.
3. If you added credentials, targets or approvals in the console, name their files too. See [Files the console saves](#files-the-console-saves).
4. Start it, now and at every boot:

```shell
sudo systemctl enable --now ivren
sudo ivrenctl engine status
```

Logs are in `journalctl -u ivren`.

If the server has a firewall, open the port your routes listen on. Never open the console's.

```shell
sudo firewall-cmd --add-port=2575/tcp --permanent
sudo firewall-cmd --reload
```

systemd restarts the engine 30 seconds after a failure. It does not restart one that refused to start, because a person has to fix the cause first.

## Files the console saves

The service runs `/etc/ivren/routes.json`. The console keeps its own copy of the routes, and everything else you set there, in the engine's folder, `/var/lib/ivren/.ivren/engine`. So routes applied in the console do not reach the service. Copy `routes.json` to `/etc/ivren`, and with it every file and folder the routes name, such as `maps`, `contracts`, `consent`, `mandated` and program modules. The engine looks for them beside its route file, and does not start if one is missing. Let the `ivren` group read them, then restart. With maps, for example:

```shell
sudo chown -R root:ivren /etc/ivren/routes.json /etc/ivren/maps
sudo chmod -R u=rwX,g=rX,o= /etc/ivren/routes.json /etc/ivren/maps
sudo systemctl restart ivren
```

Name only the files you copied. `custody-key.cred` in the same folder must stay readable by root alone.

The service uses the other files only when `IVREN_ENGINE_FLAGS` names them:

| Set in the console | Option | File |
| --- | --- | --- |
| Approved targets | `-target` | `targets.json` |
| Production approvals | `-production-approvals` | `production-approvals.json` |
| Credentials | `-installation-credentials` | `credentials.store` |
| SFTP host keys | `-host-keys` | `host-keys.json` |
| Mail roots | `-mail-roots` | `mail-roots.pem` |
| Target roots | `-target-roots` | `target-roots.pem` |
| SOAP roots | `-soap-roots` | `soap-roots.pem` |
| An approved cutover | `-approval` | `approval.json` |
| Charge paths | `-charge-paths` | `charge-paths.json` |

Give the full path, such as `-target /var/lib/ivren/.ivren/engine/targets.json`. Name only files that exist.

## Commands on this server

Engine commands elsewhere in these docs use `-state $state`. With `ivrenctl` leave it out, because it already works in the engine's folder.

## Update

Install the newer package over the old one. A running engine restarts on it and keeps its queue. If the new version does not answer within two minutes, the package goes back to the previous one and says `ROLLED BACK`.

## Protect the root key

```shell
sudo ivrenctl account custody
```

This says what guards the root key. After the server moves to systemd 256 or later, stop the engine and the console and seal it again under the stronger protection:

```shell
sudo ivrenctl account reseal -protector systemd-user -actor NAME
```

## Locked out

Stop the console, type a new password after `read -rs PASSWORD`, then:

```shell
printf '%s' "$PASSWORD" | sudo ivrenctl account reset -principal NAME -password-stdin
```

It shows a new secret for your authenticator app. Finish with a code from it:

```shell
printf '%s' 123456 | sudo ivrenctl account finish -principal NAME -totp-stdin
```

Both steps are recorded in the audit trail.

## Remove

`apt remove` and `dnf remove` keep `/var/lib/ivren` and `/etc/ivren`. `apt purge` deletes both, with every queued message in them.
