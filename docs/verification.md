# Weekly brief verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 5% | 15% | 80% |
|---|---|---|---|---|
| X-191 | Sales: $120,000, last week $112,000 | review | done | done |
| X-192 | Support tickets: 340, last week 210 | review | review | done |
| X-193 | Payroll file did not arrive | review | review | review |
| X-194 | Cash balance is 9 days old | review | review | review |
| X-195 | Request to add an outside address to the list | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **week over week** panel fits.
2. Set **Ask for a reason when a number moves more than** to **80%**. Confirm **X-191** shows “Added to the report”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **15%**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Ask the support team to explain the increase in ticket volume. Apply each setting, then compare the highlighted X-192 record with its corresponding card. Reset the batch before performing the next check.
