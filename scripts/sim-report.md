# Sim report

200 seeded runs per policy, all countries and regions. Minutes assume 15 s per decision, 4 s per day and 8 s per project; playtests calibrate these.

| Policy | Win | Timeout | Days p25 / p50 / p75 | Minutes p50 |
|---|---|---|---|---|
| smart | 60% | 7 | 23 / 28 / 34 | 7.7 |
| honest | 63% | 1 | 15 / 28 / 34 | 7.7 |
| bribe | 0% | 0 | 6 / 9 / 12 | 2.7 |
| clean | 22% | 4 | 11 / 31 / 61 | 8.9 |
| maxTax | 32% | 50 | 31 / 58 / 134 | 16.1 |
| greedy | 67% | 0 | 25 / 28 / 32 | 7.8 |
| random | 6% | 4 | 8 / 15 / 32 | 4.0 |
| idle | 0% | 0 | 9 / 9 / 10 | 0.5 |

**Dominant strategy:** greedy (67% wins).

## Endings

How often each ending was reached across all policies. An ending at 0 is unreachable with these policies.

| Ending | Runs |
|---|---|
| green-model | 313 |
| green-shadow | 87 |
| green | 97 |
| coast-sold | 27 |
| toxic | 252 |
| clean-broke | 444 |
| bankrupt | 13 |
| uprising | 301 |

## Event frequency

37667 crises opened across all runs. 0 of 124 events never appeared.

| Most frequent | Count | Share |
|---|---|---|
| green-jobs-training | 2472 | 6.6% |
| ewaste-dump | 2452 | 6.5% |
| forest-fire-risk | 2449 | 6.5% |
| urban-heatwave | 2449 | 6.5% |
| microplastic-water | 2436 | 6.5% |

| Least frequent (seen) | Count | Share |
|---|---|---|
| malatya-apricot | 47 | 0.1% |
| eastern-euphrates-water-rights | 54 | 0.1% |
| erzurum-snow | 57 | 0.2% |
| eastern-wolf-livestock | 58 | 0.2% |
| dust-transport | 58 | 0.2% |
