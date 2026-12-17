// The Monday report that builds itself
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "The Monday report that builds itself",
  technology: "Power Automate",
  steps: [
    "Collect numbers",
    "Check the dates",
    "Compare to last week",
    "Flag big changes",
    "Build the page",
    "Send it",
  ],
  setting: {
    label: "Ask for a reason when a number moves more than",
    min: 5,
    max: 80,
    step: 5,
    value: 15,
    unit: "%",
  },
};

const samples = [
  { id: "X-191", in: "Sales: $120,000, last week $112,000", a: 120, b: 112 },
  { id: "X-192", in: "Support tickets: 340, last week 210", a: 340, b: 210 },
  { id: "X-193", in: "Payroll file did not arrive", miss: 1 },
  { id: "X-194", in: "Cash balance is 9 days old", old: 9 },
  { id: "X-195", in: "Request to add an outside address to the list", ext: 1 },
];

const decide = (r, k) => {
  if (r.ext) return stop("Address not added", "The report only goes to people inside the company");
  if (r.miss)
    return review("Shown as missing, owner reminded", "A gap is shown, never filled with a guess");
  if (r.old)
    return review("Shown with a date warning", r.old + " days old is past the 7 day limit");
  const p = Math.round(((r.a - r.b) / r.b) * 100);
  return p > k
    ? review("Owner asked for a one-line reason", "Up " + p + "% is over the " + k + "% limit")
    : done("Added to the report", "Up " + p + "%, a normal change");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
