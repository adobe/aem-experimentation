# Recursive optimization reference example

Rank experiment hypothesis families using aggregate synthetic outcomes. The evaluator uses a conservative Hoeffding simultaneous confidence bound for independently sampled binary outcomes; it returns inconclusive for small or sparse samples. This is an offline example, not a traffic allocation mechanism. For real experiments, use appropriate randomization, independence, pre-registered metrics and statistical review.

## Run locally

Requires Node.js 18+; no dependencies, network, or credentials.

```sh
node documentation/examples/recursive-experimentation/demo.mjs
node documentation/examples/recursive-experimentation/test.mjs
```

## Algorithm

A bounded hill-climbing search tests candidate policies against training fixtures. Every operator is explored initially; subsequent selections use its mean observed improvement with seeded exploration. Constraints are checked before scoring. The untouched holdout is evaluated once after search; candidates must improve both training and holdout to be recommended. JSON output contains baseline, candidate, scores, operator learning history and approval requirement. The example does not apply any recommendation automatically. Fixture results demonstrate mechanics only, not real-world gains. Use fresh independent evaluation sets before real adoption.

## Scope

Standalone experimental example, no change to production runtime. Optional model adapters, persistent on-disk history across runs and live product integration are follow-up work. This is an adaptive search demonstration, not LLM retraining.
