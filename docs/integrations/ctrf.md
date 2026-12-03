---
title: CTRF reports in Test Portal
description: Read a converted report and find the corresponding tests and run date in Results.
slug: /integrations/ctrf
---

# CTRF reports in Test Portal

The integration CLI converts supported framework reports into Common Test Results Format (CTRF). If you already have a CTRF report, you can submit it directly through the [Report Upload API](../api/report-upload.md).

## Read a converted report

Save as `report.ctrf.json`. This is synthetic sample data, with one passed test and timestamps in epoch milliseconds:

```json
{
  "reportFormat": "CTRF",
  "specVersion": "0.0.0",
  "results": {
    "tool": {"name": "example"},
    "summary": {
      "tests": 1, "passed": 1, "failed": 0,
      "pending": 0, "skipped": 0, "other": 0,
      "start": 1792490400000, "stop": 1792490400012
    },
    "tests": [{
      "name": "sample check", "status": "passed", "duration": 12,
      "filePath": "example.spec.ts", "suite": ["Sample suite"]
    }]
  }
}
```

Each entry in `results.tests` describes a reported test. Use its name and file path to find the test in **Results**. The status records its outcome for this run. Summary counts let you check whether the conversion preserved the expected number of tests.

Use the summary start and stop times to select the reporting period in the UI. After upload, select the project associated with your credentials, include the report date, and [inspect the execution](../guides/test-executions.md). For a real run, follow the [framework guide](index.md) to generate and convert the source report.
