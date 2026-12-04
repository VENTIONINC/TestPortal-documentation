---
title: Publish reports with GitHub Actions
description: Retain reports and upload results after failed tests while keeping CI failures visible.
slug: /integrations/github-actions
sidebar_position: 5
---

# Publish reports with GitHub Actions

Add the workflow to your Playwright project. The job runs the tests, converts the report to CTRF on the runner, and uploads the file to Test Portal. If tests fail, the job can still publish their results and retain the reports while preserving the failed test status. Cancelling the job skips those steps.

## Prerequisites

Commit your Playwright project configuration and npm lockfile. Configure the application's normal test server in that project. Set these repository Actions secrets/variables:

| Name | Kind | Value |
| --- | --- | --- |
| `TEST_PORTAL_API_KEY` | Secret | Destination project's upload key |
| `TEST_PORTAL_PACKAGE_TOKEN` | Secret | GitHub Packages token with access to the CLI |
| `TEST_PORTAL_URL` | Variable | Full backend CTRF API-key upload URL |

Package read permissions and a published CLI 1.1.2 are required. This workflow runs on trusted pushes/manual dispatch; review your trust/secrets policy before adding pull-request triggers. Test reports can contain application data: review artifact access and retention for your repository.

## Workflow

Save as `.github/workflows/test-portal.yml` in your test project. Use a fresh report directory in the job and your project's compatible Playwright dependency version.

```yaml
name: Tests and Test Portal
on:
  push:
  workflow_dispatch:
permissions:
  contents: read
jobs:
  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
        with:
          node-version: '22'
          cache: npm
      - name: Install test dependencies
        run: npm ci
      - name: Install Playwright browsers
        run: npx playwright install --with-deps chromium
      - name: Run tests
        env:
          PLAYWRIGHT_JSON_OUTPUT_NAME: reports/playwright.json
        run: |
          mkdir -p reports
          npx playwright test --reporter=json
      - name: Install integration CLI
        if: ${{ !cancelled() && hashFiles('reports/playwright.json') != '' }}
        env:
          NPM_TOKEN: ${{ secrets.TEST_PORTAL_PACKAGE_TOKEN }}
        run: |
          export NPM_CONFIG_USERCONFIG="$RUNNER_TEMP/test-portal.npmrc"
          printf '%s\n' '@vention-test-portal:registry=https://npm.pkg.github.com' '//npm.pkg.github.com/:_authToken=${NPM_TOKEN}' > "$NPM_CONFIG_USERCONFIG"
          npm install --global @vention-test-portal/test-portal-integration-cli@1.1.2
      - name: Convert report
        id: convert
        if: ${{ !cancelled() && hashFiles('reports/playwright.json') != '' }}
        run: |
          TEST_PORTAL_URL= test-portal-cli --input reports/playwright.json --type playwright --output reports/report.ctrf.json
          node -e 'const r=require("./reports/report.ctrf.json"); if(!r.results.tests.length) process.exit(1)'
      - name: Upload and verify
        if: ${{ !cancelled() && steps.convert.outcome == 'success' && hashFiles('reports/report.ctrf.json') != '' }}
        env:
          TEST_PORTAL_URL: ${{ vars.TEST_PORTAL_URL }}
          TEST_PORTAL_API_KEY: ${{ secrets.TEST_PORTAL_API_KEY }}
        run: |
          test -n "$TEST_PORTAL_URL"
          test -n "$TEST_PORTAL_API_KEY"
          REPORT_FILE=reports/report.ctrf.json
          status=$(curl --silent --show-error --fail-with-body --max-time 120 \
            --output upload-response.json --write-out '%{http_code}' \
            --header "X-API-Key: $TEST_PORTAL_API_KEY" \
            --form "report=@${REPORT_FILE};type=application/json" \
            "$TEST_PORTAL_URL")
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
      - name: Retain test reports
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: test-reports
          path: reports/
          if-no-files-found: warn
          retention-days: 7
```

Configure a Chromium project or add the other browsers your tests require to the browser installation step. Keep actions pinned to commit SHAs. Review [checkout](https://github.com/actions/checkout), [setup-node](https://github.com/actions/setup-node), and [upload-artifact](https://github.com/actions/upload-artifact) releases when updating them. For self-hosted runners, check the runtime requirements of each action.

## Failure behavior

`!cancelled()` overrides the implicit success condition, so reporting can continue after failed tests. File conditions prevent uploading an absent report; they do not hide the original test failure. No `continue-on-error` is used. If setup fails before test execution there may be no report, and the job remains failed.

The conversion command sets an empty webhook URL, which takes precedence over a project `.env` entry. The upload step runs only after conversion and its nonempty-report check succeed. cURL exits nonzero on HTTP/network failures, the upload step requires HTTP 201, `success: true`, an execution UUID and a `specsProcessed` count equal to the number of submitted tests. The upload step makes one request. If the response is lost, check the project’s executions before rerunning the upload. The server may already have imported the report.

The artifact step can retain source/converted reports after failed tests, conversion or upload. It intentionally excludes the HTTP response and registry configuration. Secrets never appear as literal workflow values.

## Verify results

Inspect the upload step's execution ID and the artifact counts, then open the same project/date in Test Portal **Results**. GitHub build metadata is detected by the CLI. For another framework, use its [integration guide](index.md) to replace the report generation, preparation, and conversion steps, and preserve equivalent failure conditions and count checks.

If a run cannot install the CLI or upload the report, see [troubleshooting](../troubleshooting.md).
