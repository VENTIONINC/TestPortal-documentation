---
title: JUnit
description: Convert JUnit XML to CTRF and publish the results to Test Portal.
slug: /integrations/junit
---

# JUnit

## Generate the source report

In a Maven project that runs JUnit with [Surefire](https://maven.apache.org/surefire/maven-surefire-plugin/), run the tests and locate the resulting XML files:

```bash
mvn test
```

Surefire normally writes one `TEST-*.xml` per test class under `target/surefire-reports/`. Replace the example filename below with one from the current run. Each conversion reads one file. For a single report covering multiple classes, supply a JUnit XML file with a `testsuites` root and one direct `testsuite` child per suite.

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input target/surefire-reports/TEST-example.CheckoutTest.xml --type junit --output reports/junit.ctrf.json
```

## Verify the converted report

Compare the converted tests with the `testcase` elements directly inside each suite. This converter reads a single `testsuite` or the immediate suites under `testsuites`. If counts differ, check for nested suites or additional class reports.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/junit.ctrf.json
```
