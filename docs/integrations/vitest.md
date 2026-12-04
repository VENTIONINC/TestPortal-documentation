---
title: Vitest
description: Convert Vitest JSON to CTRF and publish the results to Test Portal.
slug: /integrations/vitest
---

# Vitest

## Generate the source report

From your Vitest project, write the [JSON reporter](https://vitest.dev/guide/reporters#json-reporter) output to a file:

```bash
mkdir -p reports
npx vitest run --reporter=json --outputFile=reports/vitest.json
```

The converter reads the file name and individual assertion results from each entry in `testResults`. Use the original Vitest JSON directly.

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input reports/vitest.json --type vitest --output reports/vitest.ctrf.json
```

## Verify the converted report

Compare the converted tests with the assertions in `testResults[].assertionResults` and the source total `numTotalTests`. A skipped assertion remains skipped, and Vitest’s `todo` becomes CTRF `pending`. If a test file failed before collecting assertions, inspect its runner errors separately.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/vitest.ctrf.json
```
