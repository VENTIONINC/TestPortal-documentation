---
title: Upload reports with REST
description: Submit CTRF or Playwright JSON as multipart files and check the import response.
slug: /api/report-upload
sidebar_position: 3
---

# Upload reports with REST

This reference selects the public report-ingestion interface used by integrations and upload-key settings. It is not a catalog of every backend route. Examples assume an accessible instance and authorized project.

## Choose the matching route

All paths below include the backend's `/api` prefix. Replace the example backend origin with the address supplied by your maintainer.

| POST path | File contents | Authentication | Additional field |
| --- | --- | --- | --- |
| `/api/v2/upload-ctrf-report-api-key` | CTRF JSON, including CLI output | `X-API-Key` | None; key selects project |
| `/api/v2/upload-ctrf-report` | CTRF JSON | API JWT Bearer | `projectId` |
| `/api/v2/upload-json-report-api-key` | Raw Playwright JSON | `X-API-Key` | None; key selects project |
| `/api/v2/upload-json-report` | Raw Playwright JSON | API JWT Bearer | `projectId` |

Use **multipart/form-data**, with one JSON file in field **`report`**. The file limit is **50 MiB**. Let cURL create the multipart boundary. The raw JSON route accepts Playwright JSON only. For any [supported framework](../integrations/index.md#guides), including Playwright, the CLI converts the source report to CTRF. Send that output to a CTRF endpoint.

## Minimal CTRF example

Use the [one-test CTRF example](../integrations/ctrf.md#read-a-converted-report) to prepare `report.ctrf.json`, or convert a [framework report](../integrations/index.md).

## Submit and assert acceptance

In the same Bash session, use the `REPORT_FILE` assignment from your framework guide. For the one-test example above, set `REPORT_FILE=report.ctrf.json`. Supply the destination [project upload key](../getting-started/authentication.md) as `TEST_PORTAL_API_KEY` and replace the example backend origin before running cURL.

```bash
set -e
: "${REPORT_FILE:?Set REPORT_FILE to the verified CTRF file}"
test -r "$REPORT_FILE"
status=$(curl --silent --show-error --fail-with-body --max-time 120 \
  --output upload-response.json --write-out '%{http_code}' \
  --header "X-API-Key: $TEST_PORTAL_API_KEY" \
  --form "report=@${REPORT_FILE};type=application/json" \
  'https://portal.example.com/api/v2/upload-ctrf-report-api-key')
test "$status" = 201
node -e '
  const fs = require("node:fs");
  const report = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  const response = JSON.parse(fs.readFileSync("upload-response.json", "utf8"));
  const expected = report.results.tests.length;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (response?.success !== true || typeof response.executionId !== "string" ||
      !uuid.test(response.executionId)) {
    throw new Error("Expected success and an execution UUID");
  }
  if (response.specsProcessed !== expected) {
    throw new Error("Expected " + expected + " processed tests, received " + response.specsProcessed);
  }
  console.log("Execution:", response.executionId, "Specs:", expected);
' "$REPORT_FILE"
```

A successful import returns HTTP **201**. The following is an illustrative response, not live evidence; the UUID and count depend on the report:

```json
{
  "success": true,
  "executionId": "11111111-1111-4111-8111-111111111111",
  "specsProcessed": 1
}
```

Additional analysis fields may be present depending on report path and instance/user configuration. Do not require them for upload acceptance. After the processed count matches the number of submitted tests, use the execution ID for [UI verification](../guides/test-executions.md).

## Raw Playwright JSON

Use the source report from the [Playwright guide](../integrations/playwright.md), before CLI conversion:

```bash
curl --fail-with-body --show-error \
  --header "X-API-Key: $TEST_PORTAL_API_KEY" \
  --form 'report=@reports/playwright.json;type=application/json' \
  'https://portal.example.com/api/v2/upload-json-report-api-key'
```

JWT alternatives use the corresponding route and `projectId` shown in [authentication](authentication.md). Keep raw and converted reports distinguishable so they cannot be sent to the wrong route.

## Errors and retries

| Symptom | Verified behavior and resolution |
| --- | --- |
| 401 | Check the key/header with [authentication](authentication.md) |
| 400, `Only JSON files are allowed` | Supply a JSON file, with JSON MIME type/extension |
| 400 from CTRF processing | JSON body has `error` prefixed `Failed to process raw CTRF report file.`; check the suffix |
| Missing file suffix `CTRF report file is required` | Use multipart field `report` |
| Missing project suffix `Missing required form field: projectId` | Add `projectId` on the JWT CTRF route |
| Missing CTRF results/tests | Suffix is `Invalid CTRF report format - missing results object` or `Invalid CTRF report format - missing or invalid tests array` |
| Malformed JSON | Error includes `Invalid JSON format in uploaded file:`; validate the file before sending |
| Oversized file | Reduce/split the report below 50 MiB; intermediaries may impose smaller limits |
| Timeout/network failure | Confirm backend address, connection and observed import before retrying |

A proxy can return a different status/body, so distinguish its response from application JSON. A timeout is not proof that no data was saved. Do not blindly retry an uncertain upload: first inspect Results/execution data to avoid duplicate imports. See [troubleshooting](../troubleshooting.md).

After uploading, check the response status, processed count and execution ID, then find the same execution in the UI. Use a disposable project when testing invalid credentials or malformed reports, and keep credentials out of logs.
