---
title: Getting Started
description: Join an existing Test Portal instance or set up your own, then upload a sample report, review project quality, or run a manual test.
slug: /getting-started
sidebar_position: 1
---

# Getting Started

## Join an existing instance

Ask your instance administrator for the UI address and sign-in instructions. Sign in and select the project you want to work with.

## Set up your own instance

Follow the [backend setup instructions](https://github.com/VENTIONINC/TestPortal-backend#setup-instructions) to start the API and database. Then follow the [frontend setup instructions](https://github.com/VENTIONINC/TestPortal-client#getting-started) to connect the web app to your backend. Sign in with a backend account and select a project. If this is your first project, the app opens project settings so you can create one.

[Upload your first report](first-report.md) to populate the new project and verify that the sample test appears in Results.

## Choose a first task

- **Review existing data.** [Open the Dashboard](../guides/dashboard.md) to compare outcomes over time, or [inspect test results](../guides/test-results.md) in the selected project, then open a failure to investigate it.
- **Test manually.** [Create a Test Scenario](../guides/test-scenarios.md) or [run an existing scenario](../guides/manual-test-runs.md) and record your observations.
- **Try the upload path.** [Upload your first report](first-report.md) walks through a complete one-test sample, checks the server response, and finds the test in the UI.

## Choose an integration

To publish your own results, get the backend address and a [project upload key](authentication.md). [Install the CLI](../cli/installation.md) and follow the guide for [Playwright](../integrations/playwright.md), [Jest](../integrations/jest.md), or [Cypress](../integrations/cypress.md) to generate and convert the source report. If you already have CTRF, [submit it with REST](../api/report-upload.md).

Check for HTTP 201, `success: true`, an `executionId`, and the expected `specsProcessed` count. In **Results**, select the destination project and the report date. To repeat the upload in CI, [publish reports with GitHub Actions](../integrations/github-actions.md).
