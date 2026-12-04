---
title: User Guides
description: Understand executions, results, issues, and Test Management System workflows in the Test Portal web application.
slug: /guides
sidebar_position: 1
---

# User Guides

Sign in and select the project whose scenarios or results you want to work with.

## Test reporting & analysis

[Review project quality on the Dashboard](dashboard.md) to spot changes in pass rate, investigate a rise in failures, or share a PDF report.

### Executions and results

[Inspect test results](test-results.md) to filter by day and find an individual test. [Inspect test executions](test-executions.md) to see which results belong to a run.

### Issues

[Investigate and manage issues](issues.md) to associate a failure with a known cause or record a new issue. Use [AI-assisted workflows](ai-assisted-workflows.md) to draft issue details, polish issue text, or export a dashboard PDF with AI Insights when available.

### Before investigating missing results

If the CLI finished but the import is uncertain, [verify upload acceptance](../troubleshooting.md#upload-appears-successful-but-was-rejected). If the server accepted the report, [check the project, date, and filters](../troubleshooting.md#results-do-not-appear).

## Test Management {/*#test-management-system*/}

[Create and edit Test Scenarios](test-scenarios.md) to describe steps and expected outcomes, then [organize them into folders and suites](scenario-organization.md).

### Guides

- [Run a Test Scenario manually](manual-test-runs.md) and record observations.
- [Review manual run history](manual-run-history.md) to inspect a saved run or start a retest.
- [Review scenario automation evidence](scenario-automation-evidence.md) to inspect results and issues for linked Specs.
- If your instance offers **TMS Workflow Assistant**, [use the Prompts gallery](../mcp/prompts.md#use-the-prompts-gallery) to prepare scenario or retest instructions for an AI client.
