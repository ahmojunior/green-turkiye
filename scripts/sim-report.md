# Sim report

190 seeded runs per policy, all countries and regions. Minutes assume 15 s per decision, 4 s per day and 8 s per project; playtests calibrate these.

| Policy | Win | Timeout | Days p25 / p50 / p75 | Minutes p50 | Crises p50 | Repeats p50 |
|---|---|---|---|---|---|---|
| smart | 89% | 1 | 27 / 29 / 34 | 8.8 | 26 | 0 |
| honest | 88% | 1 | 27 / 29 / 34 | 8.8 | 26 | 0 |
| bribe | 0% | 0 | 5 / 6 / 11 | 2.2 | 6 | 0 |
| clean | 34% | 13 | 24 / 57 / 89 | 16.6 | 47 | 15 |
| maxTax | 71% | 30 | 34 / 53 / 96 | 15.2 | 43 | 12 |
| patient | 96% | 2 | 36 / 39 / 42 | 8.9 | 24 | 0 |
| greedy | 89% | 2 | 27 / 30 / 36 | 9.0 | 26 | 0 |
| random | 11% | 10 | 13 / 40 / 62 | 12.0 | 35 | 3 |
| idle | 0% | 0 | 9 / 9 / 10 | 0.5 | 0 | 0 |

**Dominant strategy:** patient (96% wins).

## Regions

Win rate and, in brackets, the median day a run ends. 100 runs per cell.

| Region | Label | smart | patient | random |
|---|---|---|---|---|
| marmara | Zor | 66% (28) | 83% (39) | 0% (22) |
| blacksea | Orta | 91% (29) | 97% (36) | 0% (35) |
| aegean | Orta | 99% (32) | 99% (41) | 2% (32) |
| anatolian | Kolay | 96% (34) | 99% (40) | 33% (52) |
| mediterranean | Orta | 92% (30) | 98% (39) | 2% (34) |
| eastern | Zor | 58% (29) | 78% (38) | 2% (30) |
| southeastern | Zor | 77% (33) | 91% (39) | 11% (41) |
| nord | Orta | 99% (29) | 98% (37) | 10% (40) |
| ruhrgebiet | Orta | 90% (30) | 98% (37) | 5% (36) |
| rheinmain | Orta | 90% (31) | 98% (39) | 3% (32) |
| bayern | Kolay | 100% (29) | 100% (36) | 64% (55) |
| badenwuerttemberg | Orta | 96% (32) | 98% (40) | 1% (30) |
| ost | Zor | 96% (30) | 97% (36) | 9% (42) |
| scotland | Orta | 94% (34) | 97% (40) | 8% (44) |
| northern-england | Zor | 68% (30) | 93% (38) | 2% (32) |
| midlands | Kolay | 100% (29) | 100% (35) | 9% (35) |
| wales | Kolay | 94% (30) | 100% (39) | 79% (58) |
| southern-england | Orta | 96% (31) | 100% (39) | 3% (32) |
| northern-ireland | Zor | 97% (33) | 98% (40) | 29% (59) |

## Endings

How often each ending was reached across all policies. An ending at 0 is unreachable with these policies.

| Ending | Runs |
|---|---|
| green-model | 683 |
| green-shadow | 55 |
| green | 170 |
| coast-sold | 45 |
| toxic | 287 |
| clean-broke | 116 |
| bankrupt | 12 |
| uprising | 283 |

## Event frequency

52156 crises opened across all runs. 0 of 229 events never appeared.

| Most frequent | Count | Share |
|---|---|---|
| factory-waste | 1248 | 2.4% |
| coop-compost-depot | 1246 | 2.4% |
| microplastic-water | 1228 | 2.4% |
| ewaste-dump | 1224 | 2.3% |
| plastic-ban | 1221 | 2.3% |

| Least frequent (seen) | Count | Share |
|---|---|---|
| konya-drip-rebound | 3 | 0.0% |
| blacksea-hes-dry-stream | 4 | 0.0% |
| aegean-lignite-dust | 5 | 0.0% |
| antalya-caretta | 21 | 0.0% |
| marmara-mucilage-returns | 22 | 0.0% |
