# Coverage and play reference

## Coverage rules

Make line coverage auditable without making quiz unusably granular.

| Diff content | Coverage unit | Must prove |
|---|---|---|
| Branch or expression | Branch/expression | Inputs, condition, result, skipped path |
| Function/method | Function plus callers | Contract, side effects, errors, call chain |
| API/type/schema | Contract | Producers, consumers, invalid/missing values |
| Database migration | Migration plus rollback/data effect | Existing data, deployment ordering, recovery |
| Config/environment | Setting plus runtime consumer | Default, override, safe failure, deploy impact |
| Dependency/lockfile | Dependency change | Reason, source, API/behaviour/security impact |
| Test | Scenario | What it proves, missing counterexample |
| Delete/rename | Removed contract plus references | Why safe; callers/assets/docs no longer need it |
| Generated/format-only | Mechanical exclusion | Generator/formatter evidence and no semantic change |

An interaction unit must name all participating files/lines. Examples: validator plus API handler; feature flag plus deployment config; schema migration plus reader; changed function plus test that misses its error branch.

## Question quality

Ask answerable questions. First derive expected answer from repository evidence. Include a concrete input when possible. Avoid asking user to guess external production data or undocumented intent; label that as an unresolved risk instead.

Good: "With `limit=0`, which branch runs, what response is returned, and why does test X not catch a negative limit?"

Weak: "What does `limit` do?"

For security-sensitive code, ask both normal flow and abuse/failure path. For async code, ask ordering, cancellation, retries, and error propagation if changed. For migrations, ask forward compatibility before rolling deploys.

## Correction language

Use direct, respectful corrections:

```
Not correct. `<fact>` is false because `<file:line>` does `<behaviour>`.
Consequence: `<observable effect or risk>`.
Retry: `<focused retrieval question>`
```

Avoid vague praise. Correct answer must state cause and effect, not repeat labels.
