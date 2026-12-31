# Sim report

190 seeded runs per policy, all countries and regions. Minutes assume 15 s per decision, 4 s per day and 8 s per project; playtests calibrate these.

| Policy | Win | Timeout | Days p25 / p50 / p75 | Minutes p50 |
|---|---|---|---|---|
| smart | 92% | 4 | 29 / 33 / 41 | 8.8 |
| honest | 91% | 3 | 29 / 33 / 43 | 8.9 |
| bribe | 0% | 0 | 6 / 9 / 14 | 2.7 |
| clean | 44% | 30 | 40 / 74 / 115 | 19.0 |
| maxTax | 76% | 35 | 41 / 69 / 113 | 19.6 |
| patient | 90% | 12 | 36 / 40 / 50 | 10.1 |
| greedy | 90% | 4 | 28 / 31 / 38 | 8.6 |
| random | 29% | 18 | 15 / 35 / 61 | 9.3 |
| idle | 0% | 0 | 9 / 9 / 10 | 0.5 |

**Dominant strategy:** smart (92% wins).

## Regions

Win rate and, in brackets, the median day a run ends. 100 runs per cell.

| Region | Label | smart | patient | random |
|---|---|---|---|---|
| marmara | Zor | 83% (32) | 84% (39) | 0% (17) |
| blacksea | Orta | 96% (30) | 94% (38) | 35% (15) |
| aegean | Orta | 99% (40) | 97% (52) | 4% (29) |
| anatolian | Kolay | 99% (36) | 96% (41) | 40% (45) |
| mediterranean | Orta | 96% (31) | 98% (39) | 28% (36) |
| eastern | Zor | 72% (29) | 70% (36) | 5% (27) |
| southeastern | Zor | 90% (37) | 84% (44) | 34% (35) |
| nord | Orta | 100% (30) | 100% (37) | 4% (50) |
| ruhrgebiet | Orta | 100% (31) | 94% (40) | 44% (25) |
| rheinmain | Orta | 97% (35) | 92% (48) | 2% (19) |
| bayern | Kolay | 100% (30) | 100% (35) | 48% (37) |
| badenwuerttemberg | Orta | 98% (34) | 96% (43) | 44% (27) |
| ost | Zor | 91% (33) | 71% (48) | 27% (33) |
| scotland | Orta | 96% (40) | 85% (60) | 39% (32) |
| northern-england | Zor | 89% (32) | 85% (40) | 27% (16) |
| midlands | Kolay | 100% (28) | 100% (34) | 49% (28) |
| wales | Kolay | 97% (31) | 99% (39) | 78% (61) |
| southern-england | Orta | 99% (34) | 97% (42) | 20% (26) |
| northern-ireland | Zor | 89% (35) | 87% (50) | 42% (59) |

## Endings

How often each ending was reached across all policies. An ending at 0 is unreachable with these policies.

| Ending | Runs |
|---|---|
| green-model | 648 |
| green-shadow | 116 |
| green | 209 |
| coast-sold | 17 |
| toxic | 253 |
| clean-broke | 75 |
| bankrupt | 2 |
| uprising | 284 |

## Event frequency

57559 crises opened across all runs. 0 of 204 events never appeared.

| Most frequent | Count | Share |
|---|---|---|
| microplastic-water | 3598 | 6.3% |
| green-jobs-training | 3497 | 6.1% |
| ewaste-dump | 3377 | 5.9% |
| solar-incentive | 2868 | 5.0% |
| tourist-season | 2630 | 4.6% |

| Least frequent (seen) | Count | Share |
|---|---|---|
| aegean-lignite-dust | 3 | 0.0% |
| blacksea-hes-dry-stream | 4 | 0.0% |
| konya-drip-rebound | 5 | 0.0% |
| marmara-mucilage-returns | 22 | 0.0% |
| antalya-caretta | 56 | 0.1% |
