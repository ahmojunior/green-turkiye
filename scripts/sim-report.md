# Sim report

190 seeded runs per policy, all countries and regions. Minutes assume 15 s per decision, 4 s per day and 8 s per project; playtests calibrate these.

| Policy | Win | Timeout | Days p25 / p50 / p75 | Minutes p50 |
|---|---|---|---|---|
| smart | 89% | 2 | 28 / 32 / 39 | 9.2 |
| honest | 89% | 1 | 28 / 33 / 40 | 9.3 |
| bribe | 0% | 0 | 6 / 9 / 12 | 2.9 |
| clean | 35% | 19 | 30 / 54 / 94 | 16.1 |
| maxTax | 73% | 30 | 40 / 63 / 104 | 17.8 |
| patient | 95% | 1 | 36 / 40 / 47 | 9.4 |
| greedy | 87% | 0 | 27 / 30 / 34 | 8.7 |
| random | 12% | 6 | 14 / 37 / 64 | 10.7 |
| idle | 0% | 0 | 9 / 9 / 10 | 0.5 |

**Dominant strategy:** patient (95% wins).

## Regions

Win rate and, in brackets, the median day a run ends. 100 runs per cell.

| Region | Label | smart | patient | random |
|---|---|---|---|---|
| marmara | Zor | 66% (29) | 84% (40) | 1% (16) |
| blacksea | Orta | 85% (31) | 95% (36) | 3% (32) |
| aegean | Orta | 98% (43) | 99% (52) | 2% (26) |
| anatolian | Kolay | 93% (37) | 97% (41) | 33% (47) |
| mediterranean | Orta | 94% (32) | 97% (40) | 3% (30) |
| eastern | Zor | 64% (30) | 78% (37) | 3% (26) |
| southeastern | Zor | 77% (44) | 91% (40) | 9% (47) |
| nord | Orta | 97% (30) | 99% (38) | 10% (40) |
| ruhrgebiet | Orta | 90% (34) | 98% (43) | 5% (34) |
| rheinmain | Orta | 86% (34) | 96% (46) | 2% (26) |
| bayern | Kolay | 100% (30) | 100% (36) | 51% (52) |
| badenwuerttemberg | Orta | 96% (35) | 96% (43) | 1% (26) |
| ost | Zor | 91% (33) | 94% (40) | 9% (42) |
| scotland | Orta | 98% (38) | 98% (51) | 5% (37) |
| northern-england | Zor | 71% (31) | 92% (40) | 3% (31) |
| midlands | Kolay | 100% (28) | 100% (35) | 6% (32) |
| wales | Kolay | 97% (31) | 97% (40) | 73% (49) |
| southern-england | Orta | 97% (34) | 100% (40) | 3% (31) |
| northern-ireland | Zor | 97% (36) | 97% (53) | 33% (55) |

## Endings

How often each ending was reached across all policies. An ending at 0 is unreachable with these policies.

| Ending | Runs |
|---|---|
| green-model | 621 |
| green-shadow | 111 |
| green | 180 |
| coast-sold | 24 |
| toxic | 257 |
| clean-broke | 116 |
| bankrupt | 11 |
| uprising | 331 |

## Event frequency

55225 crises opened across all runs. 0 of 204 events never appeared.

| Most frequent | Count | Share |
|---|---|---|
| microplastic-water | 3423 | 6.2% |
| green-jobs-training | 3400 | 6.2% |
| ewaste-dump | 3180 | 5.8% |
| solar-incentive | 2626 | 4.8% |
| tourist-season | 2508 | 4.5% |

| Least frequent (seen) | Count | Share |
|---|---|---|
| aegean-lignite-dust | 1 | 0.0% |
| blacksea-hes-dry-stream | 4 | 0.0% |
| konya-drip-rebound | 7 | 0.0% |
| marmara-mucilage-returns | 28 | 0.1% |
| plastic-bag-clogged-drains | 37 | 0.1% |
