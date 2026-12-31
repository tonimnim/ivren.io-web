# Runs and gates

`ivren run` compares two sets of output and says PASS or FAIL. `ivren gate` decides, against your own policy, whether a change may deploy. Both work offline and suit a build pipeline.

## Compare two sets

Give it the messages the current configuration produced and the ones the change produced.

```shell
ivren run ./baseline ./candidate -out report.html -report-v2 report.json
```

- `-out` writes the change-control document to file with the change.
- `-report-v2` writes the report that `gate` reads.
- `MSH-7` and `MSH-10` are ignored, because each send makes new ones. Use `-ignore` to name others.

A message that goes in and does not come out fails the run by itself.

## Decide

```shell
ivren gate report.json -policy policy.json
```

There is no default policy, so you always say which one applies. A policy gives each rule a severity and a limit:

```json
{
  "format_version": 1,
  "policy": { "id": "site.policy", "version": "1.0.0" },
  "rules": [
    {
      "kind": "dropped_clinical_information",
      "severity": "blocking",
      "parameters": { "max_subjects": 0, "max_missing_artifacts": 0 }
    }
  ]
}
```

That shows one rule of eight. A policy must state all of them, once each and in this order, or it is refused:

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

With a signing key, `gate` writes evidence that binds the decision to the policy, target, environment, revision and expiry. It can also write JUnit and SARIF for your build system.

## Replay against two systems

`ivren replay` sends the same messages, in the same order, to two approved test targets and compares what each decided. It never sends to production.

```shell
ivren replay ./corpus -target targets.json -baseline old -candidate new -op mllp.send -seed "release 12"
```

Add `-plan-only` to see what it would do without opening a connection.

A corpus is a set of messages kept on this machine:

```shell
ivren corpus ingest ./messages -id march-adt
```
