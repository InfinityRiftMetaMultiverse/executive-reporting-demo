# Weekly brief contract

[Overview](../README.md) · [Rules](../rules.js)

## Ask for a reason when a number moves more than

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 5% | 15% | 80% | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "X-191",
  "in": "Sales: $120,000, last week $112,000",
  "a": 120,
  "b": 112
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "X-191",
  "result": "done",
  "out": "Added to the report",
  "why": "Up 7%, a normal change"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
