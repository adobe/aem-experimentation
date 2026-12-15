/*
 * Proposes the next `Experiment Split` for a running experiment from the plugin's
 * experiment config and the views and conversions observed per variant.
 */

const ALPHA = 0.05;
const MIN_VIEWS = 100;
const MIN_EVENTS = 10;

/**
 * Compares a challenger with the control.
 * Hoeffding bound on the difference of two independent proportions, with a
 * Bonferroni correction across the challengers. Conservative by design.
 * @returns {{effect: number, lower: number, upper: number}|null} null when the
 * sample is too small to judge
 */
export function compare(control, challenger, comparisons = 1) {
  const valid = ({ views, conversions }) => Number.isInteger(views)
    && Number.isInteger(conversions) && conversions >= 0 && conversions <= views;
  if (!valid(control) || !valid(challenger)) {
    throw new Error('Counts must be integers with 0 <= conversions <= views');
  }
  if (Math.min(control.views, challenger.views) < MIN_VIEWS
    || Math.min(
      control.conversions,
      control.views - control.conversions,
      challenger.conversions,
      challenger.views - challenger.conversions,
    ) < MIN_EVENTS) {
    return null;
  }
  const effect = challenger.conversions / challenger.views - control.conversions / control.views;
  const radius = Math.sqrt(
    0.5 * (1 / control.views + 1 / challenger.views) * Math.log((2 * comparisons) / ALPHA),
  );
  return { effect, lower: effect - radius, upper: effect + radius };
}

/**
 * @param {Object} config The experiment config the plugin exposes as
 * `window.hlx.experiment` (`variantNames`, `variants[name].percentageSplit`)
 * @param {Object} counts `{ [variantName]: { views, conversions } }`
 * @param {Object} [options]
 * @param {number} [options.maxShift=10] most percentage points moved from one variant
 * @param {number} [options.minShare=5] smallest percentage a variant is left with
 * @returns the verdict per challenger and the proposed split
 */
export function proposeSplit(config, counts, { maxShift = 10, minShare = 5 } = {}) {
  const [control, ...challengers] = config.variantNames;
  if (control !== 'control' || !challengers.length) {
    throw new Error('Expected an experiment config with a control and at least one challenger');
  }
  const share = {};
  challengers.forEach((name) => {
    share[name] = Math.round(Number(config.variants[name]?.percentageSplit) * 100);
    if (!Number.isFinite(share[name])) throw new Error(`No percentageSplit for ${name}`);
    if (!counts[name]) throw new Error(`No counts for ${name}`);
  });
  if (!counts.control) throw new Error('No counts for control');
  const controlShare = () => 100 - challengers.reduce((sum, name) => sum + share[name], 0);
  const current = { control: controlShare(), ...share };

  const decisions = challengers.map((name) => {
    const result = compare(counts.control, counts[name], challengers.length);
    let verdict = 'inconclusive';
    if (result && result.lower > 0) verdict = 'better';
    if (result && result.upper < 0) verdict = 'worse';
    return { variant: name, verdict, ...result };
  });
  const better = decisions.filter((d) => d.verdict === 'better').map((d) => d.variant);
  const worse = decisions.filter((d) => d.verdict === 'worse').map((d) => d.variant);

  // Traffic leaves challengers that are confidently worse. Without any, it leaves
  // the control, but only when a challenger is confidently better.
  let pool = 0;
  worse.forEach((name) => {
    const moved = Math.max(0, Math.min(maxShift, share[name] - minShare));
    share[name] -= moved;
    pool += moved;
  });
  if (!worse.length && better.length) {
    pool = Math.max(0, Math.min(maxShift, controlShare() - minShare));
  }
  // It goes to the confidently better challengers in whole points, the remainder
  // and everything else to the control.
  if (better.length) {
    const each = Math.floor(pool / better.length);
    better.forEach((name) => { share[name] += each; });
  }

  const split = { control: controlShare(), ...share };
  return {
    experiment: config.id,
    decisions,
    current,
    split,
    changed: challengers.some((name) => split[name] !== current[name]),
    // Paste into the page metadata; the control gets the remainder.
    metadata: { 'Experiment Split': challengers.map((name) => share[name]).join(', ') },
  };
}
