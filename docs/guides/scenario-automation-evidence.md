---
title: Review scenario automation evidence
description: Link Test Scenarios to Specs and understand related Results and observed-Issue evidence.
slug: /guides/scenario-automation-evidence
sidebar_position: 7
---

# Review scenario automation evidence

Open an automated result and use its scenario-link controls to link a Test Scenario to the result’s **Spec**. The link lets you review automated results alongside the scenario. Manual runs keep their own outcomes.

## Link or unlink a scenario

1. Open the automated result and its issue/context view.
2. Review the related scenarios, or open the scenario picker and search the current project's scenarios.
3. Select a scenario and confirm linking it to the result's Spec. To remove a link, use its unlink action and confirm.
4. Check the refreshed coverage list. If a write succeeds but coverage cannot refresh, refresh the data before retrying a write.

The link is project-scoped. The available picker is paginated and can be searched. A scenario may be linked to multiple Specs; links do not copy the scenario or change its fields.

## Understand the evidence

In **Results**, open the result context and select **Test Scenarios** to see scenarios linked to that result’s Spec. To retrieve evidence in the other direction, call the MCP tool `get-test-scenario` with the project and scenario IDs. The server returns `resultEvidence` for executions of linked Specs and `issueEvidence` for Issues associated with those results. Use `resultPage` and `issuePage` independently. Each collection includes its own total and page count. On an instance with MCP action discovery, use the corresponding `testportal-get-test-scenario` action.

If a scenario has no linked Specs, there is no linked execution evidence to show. A linked Spec may also have no Results, and Results may have no observed Issues. These are different states; an empty evidence collection does not by itself indicate an integration failure.

The **Related issue URL** field on a scenario is simply a URL entered by an author. It does not create a Test Portal issue association or appear as observed-Issue evidence. Likewise, a manual run and its outcome are separate from automated Results. See [manual test runs](manual-test-runs.md) and [inspect test results](test-results.md).

Deleting a scenario removes its Spec links but preserves linked Specs and existing Results, errors, assumptions, and Issues. Folder moves and suite membership changes do not alter the automated evidence.

## See also

- [Create and edit Test Scenarios](test-scenarios.md)
- [Investigate and manage issues](issues.md)
- [Scenario actions](../mcp/test-scenarios.md)
