/* eslint-disable import/no-extraneous-dependencies */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { track } from './coverage.js';
import { goToAndRunExperiment } from './utils.js';

track(test);

const PAGE = '/tests/fixtures/experiments/page-level';
const getConfig = (page) => page.evaluate(
  () => window.hlx.experiments.find((e) => e.type === 'page').config,
);

test.describe('Split proposal example', () => {
  test('Reads the plugin config and proposes a split the plugin parses back.', async ({ page }) => {
    await goToAndRunExperiment(page, PAGE);
    const config = await getConfig(page);

    // The example is an ES module, so it runs in the page next to the plugin. The
    // import lives in a string so the test runner's Babel transform leaves it alone.
    const counts = {
      control: { views: 10000, conversions: 1000 },
      'challenger-1': { views: 10000, conversions: 1700 },
      'challenger-2': { views: 10000, conversions: 500 },
    };
    const proposal = await page.evaluate(`(async () => {
      const { proposeSplit } = await import('/documentation/examples/split-proposal/proposeSplit.mjs');
      const { config } = window.hlx.experiments.find((e) => e.type === 'page');
      return proposeSplit(config, ${JSON.stringify(counts)});
    })()`);
    expect(proposal.experiment).toBe(config.id);
    expect(proposal.changed).toBe(true);
    expect(Object.keys(proposal.split)).toEqual(config.variantNames);

    // Serve the same page with the proposed metadata and let the plugin parse it.
    const html = await readFile(path.join(process.cwd(), `${PAGE}.html`), 'utf8');
    const meta = `<meta name="experiment-split" content="${proposal.metadata['Experiment Split']}"/>`;
    await page.route(`**${PAGE}`, (route) => route.fulfill({
      contentType: 'text/html',
      body: html.replace('</head>', `${meta}</head>`),
    }));
    await goToAndRunExperiment(page, PAGE);
    const { variants } = await getConfig(page);
    config.variantNames.forEach((name) => {
      expect(Number(variants[name].percentageSplit) * 100).toBeCloseTo(proposal.split[name], 6);
    });
  });
});
