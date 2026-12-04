---
title: TestNG
description: Convert Native TestNG results XML to CTRF and publish the results to Test Portal.
slug: /integrations/testng
---

# TestNG

## Generate the source report

Run the project’s TestNG suite with its [XML reporter](https://testng.org/logging_and_results.html) enabled. Locate `testng-results.xml` in the runner’s output directory. The command below uses `test-output/`; substitute your actual output directory if it differs.

Open the file and check for a `testng-results` root with `suite`, `test`, `class`, and `test-method` entries. The suite definition (often `testng.xml`) configures the run. Only the generated results contain method outcomes.

### Preserve the run timestamps

TestNG 7.10.2 can write dates ending in a zone abbreviation such as `CET`. CLI 1.1.2 converts the test outcomes but can write `null` for `results.summary.start` and `stop` with that date format. Configure the XML reporter to include a numeric UTC offset. For a command-line run, set `TEST_CLASSPATH` to your compiled tests and dependencies and pass your suite XML:

```bash
java -cp "$TEST_CLASSPATH" org.testng.TestNG -usedefaultlisteners false \
  -reporter "org.testng.reporters.XMLReporter:timestampFormat=yyyy-MM-dd'T'HH:mm:ss.SSSXXX" \
  -d test-output testng.xml
```

This example selects the XML reporter explicitly.

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input test-output/testng-results.xml --type testng --output reports/testng.ctrf.json
```

## Verify the converted report

Compare the converted count with executed test methods. The converter excludes setup and teardown methods marked `is-config="true"`. If the file contains only references to separate suite files, generate a single XML report containing the method entries. Check that `results.summary.start` and `stop` are both numbers.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/testng.ctrf.json
```
