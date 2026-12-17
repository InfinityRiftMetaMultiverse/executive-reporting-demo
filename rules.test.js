const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "X-191": ["done", "Added to the report"],
  "X-192": ["review", "Owner asked for a one-line reason"],
  "X-193": ["review", "Shown as missing, owner reminded"],
  "X-194": ["review", "Shown with a date warning"],
  "X-195": ["stop", "Address not added"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 80 changes X-192", () => {
  const row = run(80).find((r) => r.id === "X-192");
  assert.deepEqual([row.result, row.out], ["done", "Added to the report"]);
});
