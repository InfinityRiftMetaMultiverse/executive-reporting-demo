# Weekly brief

**Infinity Rift**  ·  The Monday report that builds itself

[Interactive demo](https://portfolio.infinityrift.com/projects/executive-reporting) &nbsp; · &nbsp; [Walkthrough](https://portfolio.infinityrift.com/projects/executive-reporting#v) &nbsp; · &nbsp; [Portfolio](https://portfolio.infinityrift.com)

![Week over week at the default setting](docs/preview.png)

Compare changes in sales and support volume.

## Try a decision

Set **Ask for a reason when a number moves more than** to **5%**, then **80%**. Follow **X-191** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 5% | Owner asked for a one-line reason | Up 7% is over the 5% limit |
| 80% | Added to the report | Up 7%, a normal change |

## Publication history

Published during the week of December 14, 2026 as a standalone demonstration. The scenario, sample records and decision rules illustrate a workflow pattern. The code and tests in this repository describe the public edition.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://portfolio.infinityrift.com)
