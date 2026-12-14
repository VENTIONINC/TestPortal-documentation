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

Optional text can be left blank. Scenario fields are saved with the form. When editing, only changed fields are submitted, so an untouched draft field is not meant to overwrite a newer saved value.

## Change the scenario key prefix

In **Settings → Projects → Create Project**, leave **Scenario key prefix** at `TMS` or enter your own prefix. For example, enter `qa` to give the first scenario the key `QA-1`.

To change the prefix later, open **More options** on the project card and choose **Edit Project**. The **Scenario key prefix** field shows the prefix saved for that project. Enter 1–5 letters from A to Z. Check the uppercase example, then select **Update Project** to save.

For example, if the last issued key was `TMS-42`, entering `qa` and saving the project makes the next scenario key `QA-43`. Search for either key in the project's scenario catalog. Renaming the project or changing its prefix preserves existing keys and the source keys recorded in manual runs.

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

An empty catalog means the selected project has no scenarios. **No scenarios match the current search** means the current search or filters found no rows; clear them to broaden the list. Folder, No folder, and suite views are described in [Organize scenarios](scenario-organization.md).

## Continue the workflow

- [Organize scenarios](scenario-organization.md)
- [Connect scenarios to automated evidence](scenario-automation-evidence.md)
- [Run a scenario manually](manual-test-runs.md)
- [Scenario MCP tools](../mcp/test-scenarios.md)
