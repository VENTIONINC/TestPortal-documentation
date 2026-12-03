---
title: Getting Started
description: Choose how to review results, run a scenario manually, or publish a sample or framework report.
slug: /getting-started
sidebar_position: 1
---

# Getting Started

## Prepare access

Ask your instance administrator for the UI address and sign-in instructions. Sign in and select the project you want to work with.

## Guides

- **Review existing data.** [Inspect test results](../guides/test-results.md) in the selected project, then open a failure to investigate it.
- **Test manually.** [Create a Test Scenario](../guides/test-scenarios.md) or [run an existing scenario](../guides/manual-test-runs.md) and record your observations.
- **Try the upload path.** [Upload your first report](first-report.md) walks through a complete one-test sample, checks the server response, and finds the test in the UI.

## Choose an integration

To publish your own results, get the backend address and a [project upload key](authentication.md). [Install the CLI](../cli/installation.md) and follow the guide for [Playwright](../integrations/playwright.md), [Jest](../integrations/jest.md), or [Cypress](../integrations/cypress.md) to generate and convert the source report. If you already have CTRF, [submit it with REST](../api/report-upload.md).

Check for HTTP 201, `success: true`, an `executionId`, and the expected `specsProcessed` count. In **Results**, select the destination project and the report date. To repeat the upload in CI, [publish reports with GitHub Actions](../integrations/github-actions.md).
