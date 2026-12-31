# Claims and charges

## Check claims before they go

A claims route examines each X12 837 or NCPDP claim before relaying it. It checks how the claim is built: its envelope and control totals, its version and type, and the parts every claim must have. A claim that fails is held on the **Claims** screen under **Refused**, and in Dead letters. A payer can still reject a claim that passes.

A claim it cannot decide on is sent, and flagged. Every claim goes out byte for byte: a claims route cannot filter, transform or map.

On **Refused**, open a claim to read what was found. **Close** records what became of it: resubmitted, voided or duplicate.

## Follow each claim to its answers

The claim loop matches every 837 to what comes back:

| Answer | Says |
| --- | --- |
| TA1 | The interchange was received or rejected |
| 999 | The transaction set was accepted or rejected |
| 277CA | The payer acknowledged the claim |
| 835 | It was paid, denied or reversed |

Where an answer is missing past its window, or refuses the claim, the **Loop** tab lists it as a gap. Matching is exact. If an answer could belong to more than one claim, Ivren marks each one and guesses nothing.

Turn it on in the route that sends the claims:

```json
"claims_preflight": "x12",
"claim_loop": {
  "destination": "clearinghouse",
  "returns": ["claim-answers"],
  "acknowledgement": "999",
  "acknowledgement_hours": 24,
  "claim_acknowledgement": "every_claim",
  "claim_acknowledgement_hours": 72,
  "remittance_days": 45
}
```

| Field | What it says |
| --- | --- |
| `destination` | The destination the claims go to |
| `returns` | The routes the answers arrive on, up to eight. Each carries only 999, 277, 835 or TA1 |
| `acknowledgement` | `999` or `none`, expected within up to 168 hours |
| `claim_acknowledgement` | `every_claim`, `rejections_only` or `none`, within up to 720 hours |
| `remittance_days` | How long to wait for payment, up to 365 |

**By payer** groups the gaps, and **Unmatched returns** lists answers that belong to no claim Ivren sent.

To find a claim, type its patient control number. The search is recorded and the number is not kept.

**Closing** a gap records what became of the claim: resubmitted, voided or settled elsewhere. It sends nothing.

## Eligibility, claim status and prior authorization

See [Real-time claims](/docs/real-time-claims).

## Find missing charges

Charge reconciliation counts the charge messages (`DFT^P03` and `DFT^P11`) that left a clinical system and the ones that reached billing, for each day. Describe the pair in `charge-paths.json`, in the engine's state folder:

```json
{
  "paths": [
    {
      "name": "or.charges",
      "source": "or/out",
      "billing": "billing/system",
      "window": "24h",
      "settlement": "12h",
      "zone": "UTC"
    }
  ]
}
```

| Field | What it is |
| --- | --- |
| `source`, `billing` | A route and a destination, on each side |
| `window` | The period counted: whole hours that divide a day. 24 hours unless you say |
| `settlement` | How long to wait before judging a period, so that a late batch is not counted as missing: 1 hour to 7 days |
| `zone` | The time zone days are counted in |

> On Windows, use `UTC` as the zone. Names such as `America/Chicago` work on Linux only, and on Windows the engine refuses the file and does not start.

The source side counts every charge received, even one that was later parked. The billing side counts only what was delivered.

To put a figure on missing charges, add your own average beside `paths`:

```json
"average_charge_cents": 42000,
"currency": "USD"
```

The console passes this file to the engine when it starts it. If you start the engine by hand, add `-charge-paths`.

To count from a stopped engine's archive, or a copy of one, use `ivren reconcile -paths charge-paths.json -archive DIR -key-file FILE`.

The engine checks every hour and raises an alert for missing charges. A day it had no evidence for is reported as **blind**, never as clean.

## The monthly statement

**Value** makes one page a month: claims caught, charge gaps found and recovered, quiet feeds noticed and changes approved. Every number is a count of recorded events with its evidence beside it. A figure with no source says **No data**, not zero. Money appears only when you supply your own average charge.

Pick one of the last 13 months. **Download page** saves it, and **Evidence** saves the numbers behind it. Or:

```shell
ivren report value -state $state -month 2026-12 -o value.html -customer "North General" -actor NAME
```

## What Ivren does not do

It does not adjudicate claims, post payments or send acknowledgements of its own, and it claims no conformance to a payer's companion guide.
