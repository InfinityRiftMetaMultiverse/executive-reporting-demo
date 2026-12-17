# The Monday report that builds itself

Managers spend hours copying numbers into one spreadsheet. This build collects them, checks they are fresh, points out big changes and sends one page.

**What it changes:** Managers get one report instead of building it by hand.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/executive-reporting)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Collect numbers"] --> S1
  S1["Check the dates"] --> S2
  S2["Compare to last week"] --> S3
  S3["Flag big changes"] --> S4
  S4["Build the page"] --> S5
  S5["Send it"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Ask for a reason when a number moves more than" set to 15%:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| X-191 | Sales: $120,000, last week $112,000 | Done | Added to the report | Up 7%, a normal change |
| X-192 | Support tickets: 340, last week 210 | Needs a person | Owner asked for a one-line reason | Up 62% is over the 15% limit |
| X-193 | Payroll file did not arrive | Needs a person | Shown as missing, owner reminded | A gap is shown, never filled with a guess |
| X-194 | Cash balance is 9 days old | Needs a person | Shown with a date warning | 9 days old is past the 7 day limit |
| X-195 | Request to add an outside address to the list | Stopped | Address not added | The report only goes to people inside the company |

Move the slider on the page and the results change.

## Rules it never breaks

- Missing numbers are shown as missing
- Old numbers carry a warning
- The report stays inside the company

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use Power Automate, Excel, SharePoint, Power BI, Outlook, Teams. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
