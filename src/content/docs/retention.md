# Retention

A retention policy says how long each kind of record may be kept. The engine will not start until one is active, because it needs a review window for messages it could not deliver.

## The policy that ships

`ivren-hospital-default` declares:

| Record | Period |
| --- | --- |
| Failed messages | 30 days, then review and delete |
| Clinical messages in a governed archive | 7 years |
| Operational events | 90 days on the engine, a year in reporting |
| Security audit | 6 years, then archived |
| Diagnostic logs | 30 days |

It applies only once someone activates it. Check it against your own obligations first.

> A policy is a declaration. Activating one deletes nothing and does not make the disk hold more. 
>
> The messages you see on **Messages** are kept for 90 days or 4 GB, whichever comes first. The policy does not change that.

## Activate or roll back

On **Retention**, press **Activate** beside the policy and confirm. **Roll back** returns to the one before. Only owners and administrators can, and both are recorded.

## Use your own

Press **Install policy** and choose the reviewed file, or:

```shell
ivren retention install -policy policy.json
```

The file is the shipped policy with your own numbers:

```json
{
  "schema": "ivren.data.retention/v1",
  "policy_id": "my-hospital",
  "version": "2027.01",
  "rules": [
    { "class": "clinical_payload", "storage": "edge_queue", "lifecycle": "until_settled", "max_age_days": 0, "on_expiry": "reclaim" },
    { "class": "clinical_payload", "storage": "edge_dead_letter", "lifecycle": "elapsed", "max_age_days": 30, "on_expiry": "review_then_delete" },
    { "class": "clinical_payload", "storage": "governed_archive", "lifecycle": "elapsed", "max_age_days": 2557, "on_expiry": "delete" },
    { "class": "operational_event", "storage": "edge_metadata", "lifecycle": "elapsed", "max_age_days": 90, "on_expiry": "delete" },
    { "class": "operational_event", "storage": "api_read_model", "lifecycle": "elapsed", "max_age_days": 365, "on_expiry": "delete" },
    { "class": "security_audit", "storage": "secure_journal", "lifecycle": "elapsed", "max_age_days": 2192, "on_expiry": "archive_then_delete" },
    { "class": "security_audit", "storage": "governed_archive", "lifecycle": "elapsed", "max_age_days": 2557, "on_expiry": "review_then_delete" },
    { "class": "identity_state", "storage": "secure_root", "lifecycle": "while_active", "max_age_days": 0, "on_expiry": "revoke_then_delete" },
    { "class": "diagnostic_log", "storage": "diagnostic_file", "lifecycle": "elapsed", "max_age_days": 30, "on_expiry": "delete" },
    { "class": "estate_session", "storage": "memory", "lifecycle": "session_end", "max_age_days": 0, "on_expiry": "discard" },
    { "class": "user_export", "storage": "user_chosen_export", "lifecycle": "user_controlled", "max_age_days": 0, "on_expiry": "user_controls" }
  ]
}
```

All 11 rules are required, in this order. Change only `policy_id`, `version` and the days that are not 0. A day count can be 1 to 36,500.

Installing checks and stores it. It still has to be activated in the console.
