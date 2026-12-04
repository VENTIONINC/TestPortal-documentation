---
title: pytest
description: Convert pytest-json-report JSON to CTRF and publish the results to Test Portal.
slug: /integrations/pytest
---

# pytest

## Generate the source report

Install [pytest-json-report](https://github.com/numirias/pytest-json-report) in the Python environment that runs the tests. Generate a full report with per-test details:

```bash
python -m pip install pytest-json-report
mkdir -p reports
python -m pytest --json-report --json-report-file=reports/pytest.json
```

The provider expects a `tests` array with a `nodeid`, numeric `lineno`, and `outcome` for each entry. Summary-only JSON omits these details. If your pipeline already writes JUnit XML, use the [JUnit integration](junit.md) for that file.

## Convert locally

[Install the integration CLI](../cli/installation.md). Leave `TEST_PORTAL_URL` unset in both the shell and the CLI’s `.env` file so the command only writes the converted report.

```bash
mkdir -p reports
test-portal-cli --input reports/pytest.json --type pytest --output reports/pytest.ctrf.json
```

## Verify the converted report

Compare the converted count with the entries in `tests` and check parametrized cases by name. Expected failures (`xfailed`) map to skipped and unexpected passes (`xpassed`) to passed. A setup error maps to failed.

## Upload the verified report

From the same directory, set the file path for the [checked cURL upload](../api/report-upload.md#submit-and-assert-acceptance):

```bash
REPORT_FILE=reports/pytest.ctrf.json
```
