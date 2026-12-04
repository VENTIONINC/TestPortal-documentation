---
title: Mocha
description: Convert Mocha JSON with explicit outcome flags to CTRF and publish the results to Test Portal.
slug: /integrations/mocha
---

# Mocha

## Generate the source report

Use Mocha’s [JSON reporter](https://mochajs.org/reporters/json/) in your test project:

```bash
mkdir -p reports
npx mocha --reporter json --reporter-option output=reports/mocha.json
```

## Prepare the report

Mocha records outcomes in the `passes`, `failures`, and `pending` lists. CLI 1.1.2 reads flags on each entry in `tests` and can treat an empty `err` object as a failure. Save this as `normalize-mocha.cjs` to set the flags from the reporter’s outcome lists:

```javascript
const fs = require('node:fs');
const [input, output] = process.argv.slice(2);
const report = JSON.parse(fs.readFileSync(input, 'utf8'));
const tests = [];
for (const [group, flag] of [['passes', 'pass'], ['failures', 'fail'], ['pending', 'pending']]) {
  const entries = report[group];
  if (!Array.isArray(entries) || entries.length !== report.stats[group]) {
    throw new Error('Mocha outcome count mismatch: ' + group);
  }
  for (const test of entries) tests.push({...test, [flag]: true});
}
if (!tests.length || tests.length !== report.tests.length || tests.length !== report.stats.tests) {
  throw new Error('Inspect the Mocha report for missing tests or hook failures');
}
fs.writeFileSync(output, JSON.stringify({...report, tests}));
```

```bash
node normalize-mocha.cjs reports/mocha.json reports/mocha.normalized.json
```

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input reports/mocha.normalized.json --type mocha --output reports/mocha.ctrf.json
```

## Verify the converted report

Compare the CTRF summary with the original pass, failure and pending counts. Mocha pending tests appear as skipped. Failures with an explicit `timedOut: true` flag appear under `other` in CTRF, so include them when reconciling the failure count. If the normalizer rejects a report, inspect hook failures and incomplete runs before submitting.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/mocha.ctrf.json
```
