---
title: Test Portal by Vention for test management and reporting
sidebar_label: What is Test Portal?
description: Test Portal by Vention is an open-source platform for test management and automated test reporting. Connect expected behavior with test results and investigate failures.
slug: /intro
sidebar_position: 1
---

# What is Test Portal by Vention?

This open-source platform combines test management and automated test reporting. QA teams can review manual test runs alongside results from local and CI automation in the same project. You can see which tests failed, whether the same issue has appeared before, and how outcomes have changed since the last release. The platform is free to self-host under Apache 2.0. [Explore the public repositories](https://github.com/VENTIONINC/TestPortal-client#testportal-ecosystem).

## Core concepts

Suppose checkout should show an order confirmation after payment. A tester records the steps and expected outcome in a **Test Scenario**. When the tester starts a manual run, Test Portal saves a snapshot of the steps. The tester follows them and records observations in that run.

An automated checkout test has its own **Spec**. Link the scenario to that Spec to see its **Results** and any associated **Issues** alongside the expected behavior. [Link a scenario to an automated test](guides/scenario-automation-evidence.md#link-or-unlink-a-scenario).

## How reports reach Test Portal {/*#how-the-parts-fit-together*/}

Your framework produces a source report. The integration CLI converts supported reports to CTRF, and the [Report Upload API](api/index.md) accepts them for a project. Each **Execution** groups the test results from one run. Open **Results** to inspect a test, or use the [Dashboard](guides/dashboard.md) to compare outcomes over time.

## Choose a workflow

- [Inspect test results](guides/test-results.md) to review an existing run or investigate a failure.
- [Run a Test Scenario manually](guides/manual-test-runs.md) to record observations step by step.
- [Upload your first report](getting-started/first-report.md) with a one-test sample, or [choose a framework](integrations/index.md) for your own tests.

When enabled on your instance, [AI-assisted workflows](guides/ai-assisted-workflows.md) can draft issue details for review, polish issue text, and include AI Insights in a dashboard PDF. You can also [connect a compatible MCP client](mcp/getting-started.md) to query project data and work with scenarios.
