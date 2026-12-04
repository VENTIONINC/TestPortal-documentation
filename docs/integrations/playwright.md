---
title: Playwright
description: Generate Playwright JSON, convert it to CTRF and upload the results.
slug: /integrations/playwright
sidebar_position: 2
---

# Playwright

## Overview

Use Playwright's JSON reporter with CLI provider `playwright`. HTML and blob reports are different formats. The converter flattens nested suites and carries retry information into CTRF; the final attempt determines the final test status.

## Generate the source report

From your test project:

```bash
mkdir -p reports
PLAYWRIGHT_JSON_OUTPUT_NAME=reports/playwright.json npx playwright test --reporter=json
```

This uses the [official JSON reporter](https://playwright.dev/docs/test-reporters#json-reporter). Keep your application's usual server/configuration setup. Tests can return nonzero while still writing a report; do not discard that file or turn the test failure into success.

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input reports/playwright.json --type playwright --output reports/playwright.ctrf.json
```

## Verify the converted report

Compare `results.tests` with the tests in each Playwright project. Check the tool name (`playwright`), project-prefixed test names, and the final status of each test. A retried test has one final outcome and can include earlier attempts. Error details depend on what the source report contains.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/playwright.ctrf.json
```

## Troubleshooting

`Invalid playwright format in file` means the input did not match the provider: inspect for JSON `suites` and `config`. Do not pass the HTML report. For empty or incomplete results, compare the actual tests array with the source, including project variants/retries. For HTTP failures or missing results use [troubleshooting](../troubleshooting.md).
