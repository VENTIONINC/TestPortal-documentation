---
title: Review project quality on the Dashboard
sidebar_label: Dashboard
description: Compare test outcomes over time, investigate changes in failure categories, and export a project dashboard as a PDF.
slug: /guides/dashboard
---

# Review project quality on the Dashboard

Before a release or during triage, compare test outcomes over time to see when failures increased and which ones warrant investigation. Start with a project that has [uploaded test results](../getting-started/first-report.md).

## Choose what to compare

Select the project and open **Dashboard**. In the filters, set **Period** to the window you want to review, such as **1 week**. Leave **Execution** at **All** for a project-wide view, or select an execution type to focus on comparable runs. If the view is empty, check that the project, period, and execution type include the reports you expect.

## Read the charts

| Question | Where to look |
| --- | --- |
| Did failures become more frequent, or did we simply run more tests? | Check the totals in **Statistics**, then switch **Pass rate** between counts and percentages. A higher failure count can accompany a stable failure percentage when test volume grows. |
| Which kinds of failures increased? | **Failure Breakdown** groups failures by issue category over time. Look for the day a category such as environment or script increased. |
| What does the quality score reflect? | **Product quality** weights issue categories according to project settings. If fewer than 80% of failures are linked to issues, the widget shows the linked percentage and withholds the score. |

## Investigate a change

For example, if the environment category rises on Tuesday, open **Results** in the same project. Select Tuesday and the relevant execution type, filter for failed results, and open an error message. Compare the diagnostics and associated issue across affected tests to see whether they share a cause. See [Inspect test results](test-results.md) and [Investigate and manage issues](issues.md).

## Share the report

Confirm the project, period, and execution filter, then open the **Export PDF** menu and choose **Export PDF** to download the report for that selection. If your instance has AI insights enabled, choose **Export PDF + AI** for an additional interpretation of the metrics. [Review AI insights in a dashboard PDF](ai-assisted-workflows.md#review-ai-insights-in-a-dashboard-pdf).
