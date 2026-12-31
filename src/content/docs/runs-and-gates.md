# Runs and gates

`ivren run` compares two sets of output and says PASS or FAIL. `ivren gate` decides, against your own policy, whether a change may deploy. Both work offline and suit a build pipeline.

## Compare two sets

Give it the messages the current configuration produced and the ones the change produced.

```shell
ivren run ./baseline ./candidate -out report.html -report-v2 report.json
```

- `-out` writes the change-control document to file with the change.
- `-report-v2` writes the report that `gate` reads.
- `MSH-7` and `MSH-10` are ignored, because each send makes new ones. `-ignore` replaces that list, so name them again: `-ignore MSH-7,MSH-10,PID-19`.

A message that goes in and does not come out fails the run by itself. So does a dropped segment, a dropped required field, or a message that is newly invalid. A changed value, or a dropped optional field, is listed for review and passes.

### Accept a difference you meant

`-baseline-file` names a list of differences somebody accepted:

```json
{
  "schema_version": "1.0.0",
  "id": "adt-to-lab",
  "entries": [
    {
      "key": "value_changed:MSH-5",
      "kind": "value_changed",
      "field_path": "MSH-5",
      "author": "ANN",
      "note": "The lab asked for its own code.",
      "accepted_at": "2027-01-01T00:00:00Z"
    }
  ]
}
```

### Use your own rules

`-rules` names a file that decides which differences block:

```json
{
  "schema_version": "1.0.0",
  "rules": [
    {
      "id": "receiver-changed",
      "description": "The receiving application changed.",
      "kinds": ["value_changed"],
      "path_glob": "MSH-5",
      "required_only": false,
      "severity": "blocking"
    }
  ]
}
```

> A rules file replaces the shipped rules. With only the rule above, a dropped segment would pass. Write a rule for everything that must block.

The kinds are `field_dropped`, `field_added`, `value_changed`, `cardinality_changed`, `truncated`, `encoding_changed`, `validation_failure_new`, `segment_dropped` and `segment_added`. The first rule that matches decides.

## Decide

```shell
ivren gate report.json -policy policy.json
```

There is no default policy, so you always say which one applies. This is a complete one to start from:

```json
{
  "format_version": 1,
  "policy": { "id": "customer.policy", "version": "1.0.0" },
  "rules": [
    { "kind": "dropped_clinical_information", "severity": "blocking", "parameters": { "max_subjects": 0, "max_missing_artifacts": 0 } },
    { "kind": "unexpected_semantic_change", "severity": "blocking", "parameters": { "max_subjects": 0 } },
    { "kind": "invalid_code_or_unit", "severity": "blocking", "parameters": { "max_subjects": 0, "count_deprecated_codes": true, "count_display_mismatch": true } },
    { "kind": "response_contract_unmet", "severity": "blocking", "parameters": { "max_subjects": 0, "count_response_header_defects": true } },
    { "kind": "phi_disclosure_across_boundary", "severity": "blocking", "parameters": { "approved_boundaries": ["within_estate"] } },
    { "kind": "identity_correlation_deficit", "severity": "blocking", "parameters": { "max_unmatched_identities": 0, "max_duplicate_identities": 0 } },
    { "kind": "unexpected_destination", "severity": "blocking", "parameters": { "approved_environments": ["local", "sandbox"] } },
    { "kind": "required_provider_unavailable", "severity": "blocking", "parameters": { "required_capabilities": ["comparison"] } }
  ]
}
```

Keep the `id` as `customer.policy`, and raise `version` when you change the file. All eight rules are required, once each and in this order:

| Rule | Looks for |
| --- | --- |
| `dropped_clinical_information` | Clinical content that went missing |
| `unexpected_semantic_change` | A value whose meaning changed |
| `invalid_code_or_unit` | A code or unit that is not valid |
| `response_contract_unmet` | An answer that breaks what was agreed |
| `phi_disclosure_across_boundary` | Patient data crossing a boundary nobody approved |
| `identity_correlation_deficit` | Messages that cannot be paired |
| `unexpected_destination` | An environment nobody approved |
| `required_provider_unavailable` | A check that could not run |

> On a report from `ivren run`, only dropped information, semantic change and a missing check are judged. The other five come back as not applicable, because comparing two sets of files gives them nothing to look at.

## Exit codes

| Code | Name | Meaning |
| --- | --- | --- |
| 0 | PASS | The change passed. |
| 1 | FAIL | The change should not deploy as it stands. |
| 2 | ERROR | The command could not complete. |
| 3 | INDETERMINATE | Something it needed did not answer, so nothing was decided. |
| 4 | REFUSED | An input is not usable. A person has to fix it. |

A missing answer never becomes a pass. A pipeline that knows only 0 and 1 stops on the others, which is the safe result.

## Sign the decision

With a signing key, `gate` writes evidence that binds the decision to the policy, target, environment, revision and expiry. It can also write JUnit and SARIF for your build system, which need `-evidence`.

```shell
openssl genpkey -algorithm ed25519 -out gate-key.pem
ivren gate report.json -policy policy.json -signing-key gate-key.pem -environment test -target lab-test -revision COMMIT -evidence evidence.json -junit gate.xml -sarif gate.sarif
```

`COMMIT` is the full commit hash. A decision is good for 24 hours unless `-expires-in` says otherwise, up to 7 days.

## Replay against two systems

`ivren replay` sends the same messages, in the same order, to two approved test targets and compares what each decided. It never sends to production.

```shell
ivren replay .ivren/corpus/march-adt/messages -target targets.json -baseline old -candidate new -op mllp.send -seed "release 12"
```

Add `-plan-only` to see what it would do without opening a connection.

It needs MLLP over TLS on both. A message that either side did not answer gives exit code 3. The format of `targets.json` is in [Approved targets](/docs/approved-targets#check-a-target-without-sending); for a replay, `mllp.send` goes under `reads`.

A corpus is a set of messages kept on this machine:

```shell
ivren corpus ingest ./messages -id march-adt
```

It is kept in `.ivren/corpus`, under the folder you are in. Give `replay` its `messages` folder, not the folder above, which also holds Ivren's own files.
