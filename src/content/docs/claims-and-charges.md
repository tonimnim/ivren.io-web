# Claims and charges

## Check claims before they go

A claims route examines each X12 837 or NCPDP claim before relaying it. The ones that would be rejected are held for review on the **Claims** screen. What passes goes out byte for byte: a claims route cannot filter, transform or map.

## Follow each claim to its answers

The claim loop matches every 837 to what comes back:

| Answer | Says |
| --- | --- |
| TA1 | The interchange was received or rejected |
| 999 | The transaction set was accepted or rejected |
| 277CA | The payer acknowledged the claim |
| 835 | It was paid, denied or reversed |

Where an answer is missing past its window, or refuses the claim, the **Loop** tab lists it as a gap. Matching is exact. If an answer could belong to more than one claim, Ivren marks each one and guesses nothing.

To find a claim, type its patient control number. The search is recorded and the number is not kept.

**Closing** a gap records what became of the claim: resubmitted, voided or settled elsewhere. It sends nothing.

## Real-time eligibility and status

A route can answer 270, 276 and 278 requests on the connection they arrive on, over CAQH CORE's SOAP envelope, by relaying them to the payer. A reply that does not match the request is not passed on. Prior authorization can also go to a payer's Da Vinci PAS API, for an EHR that builds the request itself.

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
      "zone": "America/Chicago"
    }
  ]
}
```

`source` and `billing` are each a route and a destination. `settlement` is how long to wait before judging a day, so that a nightly batch still on its way is not counted as missing.

The console passes this file to the engine when it starts it. If you start the engine by hand, add `-charge-paths`.

The engine checks every hour and raises an alert for missing charges. A day it had no evidence for is reported as **blind**, never as clean.

## The monthly statement

**Value** makes one page a month: claims caught, charge gaps found and recovered, quiet feeds noticed and changes approved. Every number is a count of recorded events with its evidence beside it. A figure with no source says **No data**, not zero. Money appears only when you supply your own average charge.

## What Ivren does not do

It does not adjudicate claims, post payments or send acknowledgements of its own, and it claims no conformance to a payer's companion guide.
