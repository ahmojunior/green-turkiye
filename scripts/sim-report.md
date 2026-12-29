# Sim report

200 seeded runs per policy, all countries and regions. Minutes assume 15 s per decision, 4 s per day and 8 s per project; playtests calibrate these.

| Policy | Win | Timeout | Days p25 / p50 / p75 | Minutes p50 |
|---|---|---|---|---|
| smart | 57% | 11 | 19 / 29 / 39 | 7.6 |
| honest | 61% | 2 | 19 / 29 / 37 | 7.9 |
| bribe | 0% | 0 | 6 / 8 / 12 | 2.6 |
| clean | 23% | 5 | 10 / 25 / 53 | 7.3 |
| maxTax | 30% | 52 | 33 / 64 / 150 | 17.7 |
| greedy | 67% | 1 | 25 / 28 / 34 | 7.8 |
| random | 5% | 2 | 9 / 16 / 30 | 4.4 |
| idle | 0% | 0 | 9 / 9 / 10 | 0.5 |

**Dominant strategy:** greedy (67% wins).

## Endings

How often each ending was reached across all policies. An ending at 0 is unreachable with these policies.

| Ending | Runs |
|---|---|
| green-model | 311 |
| green-shadow | 101 |
| green | 71 |
| coast-sold | 40 |
| toxic | 254 |
| clean-broke | 449 |
| bankrupt | 9 |
| uprising | 292 |

## Event frequency

39537 crises opened across all runs. 0 of 127 events never appeared.

| Most frequent | Count | Share |
|---|---|---|
| microplastic-water | 2958 | 7.5% |
| green-jobs-training | 2958 | 7.5% |
| factory-waste | 2952 | 7.5% |
| ewaste-dump | 2903 | 7.3% |
| solar-incentive | 2856 | 7.2% |

| Least frequent (seen) | Count | Share |
|---|---|---|
| erzurum-snow | 15 | 0.0% |
| eastern-igdir-smoke | 16 | 0.0% |
| malatya-apricot | 22 | 0.1% |
| eastern-snowmelt-flood | 32 | 0.1% |
| ruhr-smog-alert | 36 | 0.1% |
