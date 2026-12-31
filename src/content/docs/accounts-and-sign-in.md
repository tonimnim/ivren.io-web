# Accounts and sign-in

Nobody can register themselves. The first account is created at first run, and an administrator creates the rest.

## Add a colleague

1. On **Access**, use **Enrol a colleague**: a username, a role and a temporary password.
2. Give them the username and password.
3. At first sign-in they leave the code empty, scan their own authenticator and choose their own password.

A password needs at least six characters and cannot be a common one. Changing it, in Settings, signs out your other sessions. **Withdraw invitation** cancels one that nobody has used.

## Roles

Each account has one.

| Role | For |
| --- | --- |
| `owner`, `admin` | Running the installation: accounts, licence, approvals |
| `engineer` | Building routes, maps and credentials |
| `operator` | Starting and stopping the engine, and clearing the night's backlog |
| `auditor` | Reading the estate and the audit trail; changes nothing |
| `revenue` | Claims and charge reconciliation |
| `safety` | Drafting and approving safety files |
| `registrar` | Patient identity, and messages masked |

To change someone's role, open the menu beside their account on **Access**, choose **Change groups**, name one role and press **Save groups**. They are signed out at once.

An operator can resend a message without being able to read it. Only `safety` approves a safety file. The **Identity** screen lists exactly what each role may do.

## Single sign-on

Ivren signs people in through your identity provider with OpenID Connect. It does not support SAML sign-in.

1. In Settings, **Sign-in**, enter the issuer address, client ID and secret.
2. Register the redirect address shown there at the provider.
3. Name the claim that carries groups, and which group gives which role.
4. Press **Test sign-in**. It shows the role a person would get, and signs nobody in.

- A person whose groups give no role, or two, is refused.
- The provider must report that a second factor was used. If yours does not, an owner can turn on **Provider enforces MFA**, after the identity team confirms that it does.
- Keep one local administrator, for when the provider is down. Ivren will not remove the last one.

## Codes

A code from an authenticator app is asked for on a new computer, and then every 30 days. In a web browser it is asked for at every sign-in.

Some actions ask for a fresh one, which then covers the next five minutes:

- opening a shell, or running a command in the console that changes something,
- asking for or approving a full view or an export,
- changing accounts or sign-in,
- approving or applying a route bundle,
- installing or removing the Windows service.

Others, such as saving a target or approving production delivery, need a sign-in with a code in the last 12 hours.

## Sessions

| | |
| --- | --- |
| A session lasts | 12 hours |
| The screen locks after | 30 minutes without use |
| Wrong passwords before a wait | 5, then a minute, doubling to 15 |

The engine keeps running while the screen is locked.

## Locked out

- **Lost phone:** use a recovery code, or ask an administrator to reset you. Create recovery codes in advance, in Settings. You get ten, shown once, and each works once.
- **Forgotten password:** an administrator resets it on Access. An administrator who is locked out can reset themselves in the Ivren app on the computer where it is installed.
- **From a prompt:** an administrator can also reset an account with `ivren account reset`, then `ivren account finish`. On a Linux server that is [the way back in](/docs/linux-server#locked-out).

## Remove access

**Disable** ends the person's sessions at once and keeps the account in the list, so the audit trail still names them. There is no way to enable it again in this build, or to use the same username for a new account. For someone who signs in through your provider, **Remove account** then clears the row, and they stay refused.

Someone disabled only at your identity provider keeps their session until it ends, up to 12 hours. Disable them in Ivren as well to end it at once.
