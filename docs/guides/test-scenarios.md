---
title: Create and edit Test Scenarios
description: Author structured Test Scenarios, ordered steps, and find them in the project catalog.
slug: /guides/test-scenarios
sidebar_position: 5
---

# Create and edit Test Scenarios

Test Scenarios store reusable test instructions in structured fields and ordered steps. Select a project, open **Test Scenarios**, then choose **Create scenario**. To change a saved scenario, open it and choose **Edit** from its actions.

## Enter scenario details

Use a clear **Title**. When you save a new scenario, Test Portal assigns it a key such as `TMS-42`. The key is unique within the project. You can also enter:

- **Details** to describe the behavior under test.
- **Priority** as Low, Medium, or High.
- **Preconditions** and **Test data** to record setup information.
- **Related issue URL** as a link to an issue in another tracker or system. This field is a URL, not a linked Test Portal issue or execution evidence.

Leave optional text fields blank if they do not apply. When you choose **Save changes**, the form sends the changed detail fields together with the complete ordered steps, suite selection and revision you started from. If a revision conflict prevents the save, the form keeps your draft so you can review it against the latest saved scenario.

## Add and maintain steps

Each step has an **Action** and an optional **Expected result**. In a new scenario, add and order steps in the form, then select **Save scenario**.

The detail page displays the saved steps in order. To add, edit, reorder, or remove a step, choose **Edit** to open the scenario form. Select **Save changes** once to save the step changes together with any scenario field changes. If no steps have been saved, the detail page shows **No steps saved**.

## Generated Markdown

Test Portal generates Markdown from the saved fields and steps. Edit the structured fields in the scenario form. MCP actions expose the generated Markdown in scenario details as read-only output.

To preview a linked scenario:

1. Open **Results**, find a failed automated test result, and click the error message in its execution card.
2. In the result context dialog, select the test tube icon labeled **Test Scenarios**. Hover over the icon to see its label.
3. Under **Related Test Scenarios**, click the scenario's key and title. The formatted Markdown appears below the scenario heading in the same dialog.

This list contains scenarios linked to the result's Spec. If it is empty, see [how to link a scenario](scenario-automation-evidence.md#link-or-unlink-a-scenario).

## Find a scenario

In the catalog, search by title or scenario key. For example, find `TMS-42` within the selected project. For API calls, use the UUID returned by the scenario listing as `scenarioId`. Use column filters to match text in a displayed column, and select a column heading to sort. The initial order is newest first. The catalog paginates results and shows server-calculated totals.

An empty catalog means the selected project has no scenarios. **No scenarios match the current search** means the current search or filters found no rows; clear them to broaden the list. To browse by folder or suite, or find scenarios without a folder, [organize your scenario list](scenario-organization.md).

## Continue the workflow

- [Organize scenarios](scenario-organization.md)
- [Connect scenarios to automated evidence](scenario-automation-evidence.md)
- [Run a scenario manually](manual-test-runs.md)
- [Scenario actions](../mcp/test-scenarios.md)
