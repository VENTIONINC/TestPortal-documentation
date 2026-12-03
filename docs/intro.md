---
title: What is Test Portal?
description: Manage test scenarios, record manual runs, and investigate automated test results with Test Portal by Vention.
slug: /intro
sidebar_position: 1
---

# What is Test Portal?

Test Portal by Vention is an open-source platform for test management and automated test reporting. QA teams use it to document expected behavior, record what happened during manual testing, and investigate results from local and CI runs.

## Core concepts

A **Test Scenario** records steps and expected outcomes. For example, a tester can write a checkout scenario and run it manually. The manual run saves a snapshot of the steps and the tester's observations, so the team can review what was tested even after the scenario changes.

A **Spec** identifies an automated test. Each **Execution** groups the **Results** from one run. Link the checkout scenario to its automated Specs to see their Results and associated **Issues** from the scenario. An Issue tracks a failure or cause across results. An **Assumption** proposes a link between an error and an Issue for review. [Explore scenario automation evidence](guides/scenario-automation-evidence.md).

## How reports reach Test Portal {/*#how-the-parts-fit-together*/}

Your framework produces a source report. The integration CLI converts supported reports to CTRF, and the [Report Upload API](api/index.md) accepts them for a project. Open **Results** in that project to inspect the execution and its tests.

## Choose a workflow

- [Inspect test results](guides/test-results.md) to review an existing run or investigate a failure.
- [Run a Test Scenario manually](guides/manual-test-runs.md) to record observations step by step.
- [Upload your first report](getting-started/first-report.md) with a one-test sample, or [choose a framework](integrations/index.md) for your own tests.

When enabled on your instance, [AI-assisted workflows](guides/ai-assisted-workflows.md) can draft issue details for review, polish issue text, and include AI Insights in a dashboard PDF. You can also [connect a compatible MCP client](mcp/getting-started.md) to query project data and work with scenarios.
