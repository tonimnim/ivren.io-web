# Limits and defaults

The numbers people ask for, in one place.

## Messages and delivery

| | |
| --- | --- |
| Largest message | 8 MB |
| Attempts before parking | 12, counting only those that reached the destination |
| Longest wait for an unreachable destination | 10 days and 7.5 hours |
| Wait between tries | 1 second, doubling to 1 minute |
| With `store_and_forward` | 1,000 attempts, up to 15 minutes apart |
| Time allowed for one attempt | 2 minutes |
| Queue on disk | 256 MB or 100,000 messages, shared by all routes |
| Free disk kept in reserve | 512 MB |
| Connections from one sender | 32 |

The queue, message size, attempts and reserve are set with `-queue-mb`, `-max-messages`, `-max-payload-kb`, `-max-attempts` and `-disk-reserve-mb`. They are options of `ivren engine run`: on Linux, put them in `IVREN_ENGINE_FLAGS`. The Windows console and service always use the numbers above.

## Planning and testing

| | |
| --- | --- |
| Messages rehearsed for each route | 200 from the console, up to 2,000 from a prompt |
| Traffic a plan can replay | 7 days from the console, up to 31 from a prompt |
| Shadow clean time | 1, 3, 7 or 14 days |
| Cutover approval | 24 hours |
| Production approval | 1 year |

## Access

| | |
| --- | --- |
| Session | 12 hours |
| Screen lock | 30 minutes |
| Full view of one message | 30 minutes |
| Message export | 200 messages, 16 MB |
| Password | At least 6 characters |
| Recovery codes | 10, each used once |
| Shells open at once | 8 |

## Records

| | |
| --- | --- |
| Messages | 90 days or 4 GB |
| Delivery receipts | 13 months or 8 GB |
| Alert destinations | 8 |
| Shadow runs at once | 8 |
| Fleet sites | 50 |
| Downtime window | 7 days |

## Ports

| | |
| --- | --- |
| Starter route | 2575 to 2585, this computer only |
| Metrics | 9464, this computer only |

Commands and exit codes are in the [CLI reference](/docs/cli-reference).
