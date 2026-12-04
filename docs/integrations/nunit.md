---
title: NUnit
description: Convert NUnit 3 result XML to CTRF and publish the results to Test Portal.
slug: /integrations/nunit
---

# NUnit

## Generate the source report

Build your test assembly and run it with the [NUnit console runner](https://docs.nunit.org/articles/nunit/running-tests/Console-Command-Line.html). Substitute your assembly path for `Checkout.Tests.dll`:

```bash
mkdir -p reports
nunit3-console Checkout.Tests.dll --result=reports/nunit.xml
```

Use the default NUnit 3 result format. Its root is `test-run`, with `test-case` entries inside the suite hierarchy. If your runner produced a TRX file, configure NUnit XML output before converting.

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input reports/nunit.xml --type nunit --output reports/nunit.ctrf.json
```

## Verify the converted report

Compare `results.tests` with the individual `test-case` elements in the XML. The converter walks nested suites, so include cases from child fixtures when checking counts. An ignored case reported as `Skipped` remains skipped. An `Inconclusive` result becomes CTRF `pending`.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/nunit.ctrf.json
```
