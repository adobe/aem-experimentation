# Example: proposing the next Experiment Split

Reads the experiment config the plugin exposes as `window.hlx.experiment` and the views and conversions observed per variant, and proposes the next value for the `Experiment Split` metadata. It only produces a proposal for an author to review. It does not change the plugin, the page or the traffic allocation.

## Input

1. The experiment config. In the browser console of a page running the experiment:

   ```js
   copy(JSON.stringify(window.hlx.experiment))
   ```

   Only `id`, `variantNames` and `variants[name].percentageSplit` are used. Save it as `config.json`.

2. The counts per variant, from your RUM data (for instance the [inline reporting](../../experiments.md#inline-reporting) in the overlay). Save them as `counts.json`:

   ```json
   {
     "control": { "views": 10000, "conversions": 1000 },
     "challenger-1": { "views": 10000, "conversions": 1700 },
     "challenger-2": { "views": 10000, "conversions": 500 }
   }
   ```

   The numbers above are made up to show the format.

## Run

Requires Node.js 18+; no dependencies, network or credentials.

```sh
node documentation/examples/split-proposal/cli.mjs config.json counts.json
node documentation/examples/split-proposal/test.mjs
```

The module also loads in the browser:

```js
const { proposeSplit } = await import('/documentation/examples/split-proposal/proposeSplit.mjs');
proposeSplit(window.hlx.experiment, counts);
```

## Output

- `decisions`: per challenger, the difference in conversion rate to the control with its lower and upper bound, and a verdict: `better`, `worse` or `inconclusive`.
- `current` and `split`: whole percentages per variant, before and after.
- `metadata`: the `Experiment Split` value to paste into the page metadata. The control gets the remainder, as in the [split documentation](../../experiments.md).
- `changed`: `false` when nothing is confidently better or worse, in which case the split is left as it is.

## Rules

- A challenger is `worse` or `better` only when a Hoeffding bound on the difference to the control, with a Bonferroni correction across challengers, excludes zero. Fewer than 100 views, or fewer than 10 conversions or non-conversions in either variant, is `inconclusive`. The bound is conservative, and it assumes views are independent and visitors were allocated at random; an experiment that uses `selectVariant` to pin visitors does not meet that.
- At most 10 percentage points leave a `worse` challenger per run, and no variant drops below 5%. Both are options of `proposeSplit`.
- The freed traffic goes to the `better` challengers, or to the control when there are none. When no challenger is `worse` but one is `better`, up to 10 points move from the control to it.
- Changing the split while an experiment runs affects how later results should be read. Review the proposal before applying it.

## Tests

`test.mjs` checks the rules on counts it defines. `tests/splitProposal.test.js` runs in the Playwright suite: it loads a fixture page, passes the plugin's own config to the example in the browser, serves the page again with the proposed metadata and checks that the plugin parses it back to the proposed split.
