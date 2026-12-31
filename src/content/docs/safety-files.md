# Safety files

**Evidence** drafts a hazard log or a safety checklist from your estate and the engine's own records. A person reviews it. A file is always marked as a generated draft and claims no compliance.

## Layouts

| Layout | What it is |
| --- | --- |
| `uk-dcb0160:v1` | A hazard log for a hospital (DCB0160) |
| `uk-dcb0129:v1` | A hazard log for a manufacturer (DCB0129) |
| `us-hipaa-164.308:v1` | A HIPAA security risk analysis |
| `us-safer:v1` | The SAFER guides, as a checklist |
| `us-joint-commission:v1` | A Joint Commission checklist |

The layouts are Ivren's own, not official forms.

## Hazard logs

Each row is one field passing from one interface to the next, with what could go wrong and a remaining risk: critical, high, moderate or low. The risk comes down when Ivren holds evidence for that field:

- an approved change,
- a [data contract](/docs/data-contracts) that has checked traffic and found nothing,
- a [shadow run](/docs/shadow-and-cutover) that is ready,
- an accepted delivery receipt, for rows about routing.

## Checklists

Each practice says **Evidence cited**, when Ivren's records speak to it, or **Site attests**, when only your staff can answer.

## Draft, review and export

1. On **Evidence**, press **Draft** and choose a layout.
2. Someone with the `safety` role approves or rejects it. Nobody else can.
3. Download it as **Printable** or **JSON**.

Engineers and the safety role can draft. Auditors can read and export.

When you open an old file, Ivren checks it against today's records. **A new draft would differ** lists what has changed. The file itself never does.

## From a prompt

```shell
ivren evidence-pack generate -layout uk-dcb0160:v1 -estate estate.json -state $state -actor NAME -o hazards.json -html hazards.html
ivren evidence-pack verify hazards.json
```

`$state` is the engine's folder. See [Commands and the state folder](/docs/engine#commands-and-the-state-folder). Start the engine first, or no row has any evidence behind it. `verify` exits with 1 if the file was edited.
