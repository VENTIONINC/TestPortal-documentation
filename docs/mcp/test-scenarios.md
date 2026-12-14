---
title: Test Scenario MCP tools
description: Discover and call project-scoped MCP actions for Test Scenario authoring, steps and automation links.
slug: /mcp/test-scenarios
sidebar_position: 4
---

# Test Scenario MCP tools

This reference describes scenario action IDs, including step operations and automation links. Discover their contracts on the connected instance using `testportal-find-action`. For transport and authentication setup, see [MCP getting started](getting-started.md).

These IDs are passed to `testportal-execute-action`; direct calls to former tool names are unsupported. See the [client migration guidance](tools.md#migrate-existing-clients).

All IDs are UUID strings. Use the project UUID and scenario UUID for the same project. Each example below shows the `name` and `arguments` passed to MCP `tools/call`; the MCP client handles transport/session fields. UUIDs and content are synthetic.

## Tool inputs

| Tool | Required inputs | Optional inputs, defaults, and effects |
| --- | --- | --- |
| `testportal-create-test-scenario` | `projectId`, `title` | `folderId` UUID or null; nonblank `details`, `preconditions`, `testData`; `priority`: `low`, `medium` (default), or `high`; absolute HTTP(S) `relatedIssueUrl` or null; `steps` defaults to `[]`, each with nonblank `action` and optional nonblank `expectedResult`. The authenticated user becomes `createdById`. |
| `testportal-list-test-scenarios` | `projectId` | `page` defaults to 1; `limit` defaults to 30, maximum 100. `folderId` is a folder UUID or `unfiled`; folder UUIDs include descendants by default, or use `includeDescendants: false` for direct assignments. `suiteId` filters by suite UUID. `search` matches title/key. `createdById` filters by one creator UUID. Alternatively, use `createdByIds` with comma-separated distinct creator UUIDs. `priority` accepts one or more comma-separated values from `low`, `medium`, and `high`. Multiple authors and priorities match any value within their respective filters. `scenarioKey`, `title`, `details`, `folder`, and `createdBy` are case-insensitive literal substring filters; blank filters are ignored. `sort` is `recently_created` (default), `recently_updated`, or `title_asc`. Alternatively use `sortField` (`scenarioKey`, `title`, `details`, `folder`, `createdBy`, `createdAt`, `updatedAt`) with `sortDirection` `asc` or `desc` (default `desc`). `sortDirection` requires `sortField`; `sort` cannot be combined with `sortField`. |
| `testportal-get-test-scenario` | `scenarioId`, `projectId` | `resultPage`/`issuePage` default to 1; `resultLimit`/`issueLimit` default to 30, maximum 100. Result and issue evidence are paginated independently. |
| `testportal-update-test-scenario` | `scenarioId`, `projectId`, and at least one editable field | Any of `title`, `details`, `preconditions`, `testData`, `priority`, `relatedIssueUrl`. Omitted fields stay unchanged; null clears nullable fields. Priority requires `low`, `medium`, or `high`. Text must be nonblank after trimming when supplied. Markdown, steps, folder assignment, and immutable fields are not accepted. |
| `testportal-delete-test-scenario` | `scenarioId`, `projectId` | Deletes the scenario and its links; linked Specs and existing execution evidence are preserved. |
| `testportal-append-test-scenario-step` | `scenarioId`, `projectId`, `action` | `expectedResult` is optional and nonblank if supplied. Appends one step with a generated stable UUID and returns full scenario detail. |
| `testportal-update-test-scenario-step` | `scenarioId`, `projectId`, `stepId`, and at least one of `action` or `expectedResult` | Supplied text must be nonblank after trimming. Omitted fields stay unchanged; `expectedResult: null` clears it. Returns full scenario detail. |
| `testportal-delete-test-scenario-step` | `scenarioId`, `projectId`, `stepId` | Deletes that step and compacts the remaining positions. Returns full scenario detail. |
| `testportal-reorder-test-scenario-steps` | `scenarioId`, `projectId`, `stepIds` | `stepIds` must contain every current step UUID exactly once, in the requested order. An empty array is valid only for a scenario with no steps. Returns full scenario detail. |

Creation returns a server-assigned key such as `TMS-42`. The prefix defaults to `TMS` and can be changed in **Edit Project**. If the project switches to `QA` after issuing `TMS-42`, the next scenario receives `QA-43`. Both keys remain searchable within the project. Pass the issued key as the `scenarioKey` filter to `testportal-list-test-scenarios`, select the exact match, then pass its UUID as `scenarioId` to read or modify the scenario.

Create and update reject caller-supplied keys and null priority. The list response contains lightweight summaries; use `testportal-get-test-scenario` for structured detail, generated Markdown, steps, and evidence. The list action combines organization ID filters with the `folder` displayed-path text filter and all other filters before sorting and pagination. Its response contains `scenarios`, `total`, `page`, `limit`, and `totalPages`; summaries include current folder and suite metadata. Manual runs have separate actions.

## Automation links

Discover `testportal-list-specs` or the link actions using `testportal-find-action`, for example `{"query":"scenario automation links","area":"tms"}`. Then pass these arguments to `testportal-execute-action` in order, substituting same-project UUIDs:

```jsonl
{"actionId":"testportal-list-specs","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","search":"login","page":1,"limit":30}}
{"actionId":"testportal-add-test-scenario-spec-link","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","scenarioId":"22222222-2222-4222-8222-222222222222","specId":"33333333-3333-4333-8333-333333333333"}}
{"actionId":"testportal-list-test-scenario-spec-links","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","scenarioId":"22222222-2222-4222-8222-222222222222","page":1,"limit":30}}
{"actionId":"testportal-get-test-scenario","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","scenarioId":"22222222-2222-4222-8222-222222222222"}}
{"actionId":"testportal-remove-test-scenario-spec-link","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","scenarioId":"22222222-2222-4222-8222-222222222222","specId":"33333333-3333-4333-8333-333333333333"}}
```

Use a discovered Spec's UUID `id`, not its project-local `key`. List links returns `{scenarioId, projectId, specs, total, page, limit, totalPages}`; add returns `{scenarioId, specId}`; remove returns `{projectId, scenarioId, specId, removed: true}`. Numeric pagination defaults to page 1 and limit 30, maximum 100. Duplicate additions and missing or repeated removals fail; after an uncertain write, list links before retrying. Removing a link preserves the Spec, Results, Issues, other associations and manual-run history. Inspect the scenario again to see evidence reachable through current links. Its authored `relatedIssueUrl` is separate from observed Issues and does not create Issue evidence. These actions do not execute tests.

## Folder and suite organization

All organization actions require `projectId`. Folder and suite IDs must belong to that project. Names are trimmed and must contain 1–200 characters; folder positions are nonnegative integers. Schemas reject unknown fields.

| Action ID | Additional inputs | Result and behavior |
| --- | --- | --- |
| `testportal-list-test-scenario-folders` | None | Complete folder tree with direct scenario counts and nullable descriptions. |
| `testportal-create-test-scenario-folder` | `name`; optional nullable `parentId`, `position` | Created folder; null or omitted parent means root. |
| `testportal-update-test-scenario-folder` | `folderId`; at least one of `name`, nullable `parentId`, `position` | Updated folder. Null parent moves it to root; cycles and depth greater than five levels are rejected. |
| `testportal-delete-test-scenario-folder` | `folderId` | `{"deleted": true}`. Deletes the folder and its descendants. Scenarios move to Unfiled, with the session user recorded as updater. Suite memberships and run history are preserved. |
| `testportal-move-test-scenarios-to-folder` | `scenarioIds`, `folderId` UUID or null | `{"moved": count}`. The entire batch moves atomically; null selects Unfiled. Read scenario detail to verify its folder, revision, and authenticated updater. |
| `testportal-list-test-suites` | None | Suites with ordered members. |
| `testportal-get-test-suite` | `suiteId` | Current suite metadata and ordered members. |
| `testportal-create-test-suite` | `name`; optional nullable `description`, `purpose`, `release` | Created suite. |
| `testportal-update-test-suite` | `suiteId`; at least one of `name`, nullable `description`, `purpose`, `release` | Updated suite; omission preserves a field and null clears optional metadata. |
| `testportal-delete-test-suite` | `suiteId` | `{"deleted": true}`; removes the suite and memberships, preserving scenarios. |
| `testportal-add-test-suite-members` | `suiteId`, `scenarioIds` | Ordered members; existing members are unchanged. |
| `testportal-remove-test-suite-members` | `suiteId`, `scenarioIds` | Ordered members; non-members are unchanged. |
| `testportal-reorder-test-suite-members` | `suiteId`, `scenarioIds` | `{"scenarioIds": [...]}` in the new order. Supply every current member exactly once; an empty list is valid for an empty suite. |

Move, add, and remove require 1–100 distinct scenario UUIDs, and fail atomically for invalid or foreign resources. Release is a mutable current label, not a historical snapshot. Resolve the folder by its full path and use its description when helpful. Suite names can repeat. Compare each candidate’s description, purpose, release, or members and ask which suite to use if the choice is still ambiguous. Use the selected suite UUID. After a move, add, or remove, read the scenario to verify placement, membership, revision, and updater. When the response is uncertain, use the saved state to decide whether a retry is needed. Re-read a suite after a stale reorder failure and submit its complete current membership deliberately.

For example, the following `tools/call` arguments move a scenario to a folder resolved from the tree:

```json
{"name":"testportal-execute-action","arguments":{"actionId":"testportal-move-test-scenarios-to-folder","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","scenarioIds":["22222222-2222-4222-8222-222222222222"],"folderId":"33333333-3333-4333-8333-333333333333"}}}
```

To reorder a suite:

```json
{"name":"testportal-execute-action","arguments":{"actionId":"testportal-reorder-test-suite-members","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","suiteId":"44444444-4444-4444-8444-444444444444","scenarioIds":["22222222-2222-4222-8222-222222222222"]}}}
```

## `tools/call` examples

### Create a scenario

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-create-test-scenario",
    "arguments": {
      "projectId": "11111111-1111-4111-8111-111111111111",
      "title": "Sign-in accepts a valid account",
      "steps": [
        {
          "action": "Open the sign-in page",
          "expectedResult": "The form is displayed"
        },
        {
          "action": "Submit valid credentials"
        }
      ]
    }
  }
}
```

### List scenarios

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-list-test-scenarios",
    "arguments": {
      "projectId": "11111111-1111-4111-8111-111111111111",
      "search": "sign-in",
      "createdByIds": "55555555-5555-4555-8555-555555555555,66666666-6666-4666-8666-666666666666",
      "priority": "high,medium",
      "folderId": "33333333-3333-4333-8333-333333333333",
      "includeDescendants": false,
      "suiteId": "44444444-4444-4444-8444-444444444444",
      "page": 1,
      "limit": 30,
      "sort": "recently_updated"
    }
  }
}
```

### Get detail and independently paged evidence

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-get-test-scenario",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111",
      "resultPage": 1,
      "resultLimit": 10,
      "issuePage": 2,
      "issueLimit": 20
    }
  }
}
```

### Update structured fields

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-update-test-scenario",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111",
      "details": "Covers a valid account on the sign-in form",
      "relatedIssueUrl": null
    }
  }
}
```

### Delete a scenario

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-delete-test-scenario",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111"
    }
  }
}
```

### Append a step

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-append-test-scenario-step",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111",
      "action": "Sign out",
      "expectedResult": "The sign-in page is shown"
    }
  }
}
```

### Update a step

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-update-test-scenario-step",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111",
      "stepId": "33333333-3333-4333-8333-333333333333",
      "expectedResult": null
    }
  }
}
```

### Delete a step

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-delete-test-scenario-step",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111",
      "stepId": "33333333-3333-4333-8333-333333333333"
    }
  }
}
```

### Reorder all steps

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-reorder-test-scenario-steps",
    "arguments": {
      "scenarioId": "22222222-2222-4222-8222-222222222222",
      "projectId": "11111111-1111-4111-8111-111111111111",
      "stepIds": [
        "44444444-4444-4444-8444-444444444444",
        "33333333-3333-4333-8333-333333333333"
      ]
    }
  }
}
```

## Success shapes

Successful tools return MCP text content containing serialized JSON. The following abbreviated response bodies are illustrative; generated IDs, timestamps, hashes, and content vary.

`testportal-list-test-scenarios` returns summaries and pagination metadata, without steps or generated Markdown:

```json
{
  "scenarios": [{"id": "22222222-2222-4222-8222-222222222222", "projectId": "11111111-1111-4111-8111-111111111111", "createdById": "55555555-5555-4555-8555-555555555555", "title": "Sign-in accepts a valid account", "scenarioKey": "TMS-42", "details": null, "priority": "medium", "folderId": null, "folderName": null, "matchedSuiteId": null, "createdBy": {"id": "55555555-5555-4555-8555-555555555555", "name": "Example User", "email": "user@example.test"}, "createdAt": "2026-10-01T10:00:00.000Z", "updatedAt": "2026-10-01T10:00:00.000Z"}],
  "total": 1,
  "page": 1,
  "limit": 30,
  "totalPages": 1
}
```

`testportal-get-test-scenario` returns a full scenario and two separately paged evidence envelopes. Read the scenario after an edit to verify its `revision`, safe `updatedBy` identity (ID, name, and email), current `folderId`, and `suites` (IDs and names). Updater fields may be null for historical records. The authenticated session supplies attribution for field and step edits.

```json
{
  "scenario": {"id": "22222222-2222-4222-8222-222222222222", "projectId": "11111111-1111-4111-8111-111111111111", "createdById": "55555555-5555-4555-8555-555555555555", "title": "Sign-in accepts a valid account", "scenarioKey": "TMS-42", "details": null, "preconditions": null, "testData": null, "priority": "medium", "relatedIssueUrl": null, "steps": [{"id": "33333333-3333-4333-8333-333333333333", "position": 0, "action": "Open the sign-in page", "expectedResult": null}], "revision": 2, "updatedBy": {"id": "66666666-6666-4666-8666-666666666666", "name": "Example Editor", "email": "editor@example.test"}, "folderId": null, "suites": [{"id": "44444444-4444-4444-8444-444444444444", "name": "Sign-in Regression"}], "contentMd": "# Sign-in accepts a valid account\n", "contentMdHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "contentMdFormatVersion": 1, "createdAt": "2026-10-01T10:00:00.000Z", "updatedAt": "2026-10-01T10:00:00.000Z"},
  "resultEvidence": {"scenarioId": "22222222-2222-4222-8222-222222222222", "projectId": "11111111-1111-4111-8111-111111111111", "linkedSpecCount": 1, "results": [], "total": 0, "page": 1, "limit": 30, "totalPages": 0},
  "issueEvidence": {"scenarioId": "22222222-2222-4222-8222-222222222222", "projectId": "11111111-1111-4111-8111-111111111111", "linkedSpecCount": 1, "issues": [], "total": 0, "page": 1, "limit": 30, "totalPages": 0}
}
```

Create, update, and step mutation tools return the complete updated scenario, including generated Markdown metadata and ordered steps. `testportal-delete-test-scenario` instead returns a deletion confirmation:

```json
{
  "id": "22222222-2222-4222-8222-222222222222",
  "projectId": "11111111-1111-4111-8111-111111111111",
  "createdById": "55555555-5555-4555-8555-555555555555",
  "title": "Sign-in accepts a valid account",
  "scenarioKey": "TMS-42",
  "details": "Checks a valid account",
  "preconditions": null,
  "testData": null,
  "priority": "medium",
  "relatedIssueUrl": null,
  "steps": [{"id": "33333333-3333-4333-8333-333333333333", "position": 0, "action": "Open the sign-in page", "expectedResult": null}],
  "contentMd": "# Sign-in accepts a valid account\n",
  "contentMdHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "contentMdFormatVersion": 1,
  "createdAt": "2026-10-01T10:00:00.000Z",
  "updatedAt": "2026-10-01T10:05:00.000Z"
}
```

```json
{"scenarioId": "22222222-2222-4222-8222-222222222222", "projectId": "11111111-1111-4111-8111-111111111111", "deleted": true}
```

## Validation, scope, and failures

Schemas reject unknown fields, invalid UUIDs, invalid pagination, unsupported priority values, malformed or non-HTTP(S) related issue URLs, blank text, and invalid sort combinations. List page defaults to 1 and limit to 30 (maximum 100). Result and issue evidence each default to page 1 and limit 30 (maximum 100). List filtering and totals are applied before pagination. Default ordering is creation time descending, then ID descending. The authenticated session supplies the creator identity for creation; callers do not choose it.

For updates, omission preserves a value and explicit null clears a nullable value. An update with no editable fields is rejected. Append requires a nonblank action and permits an omitted expected result; it does not accept null there. Step update requires at least one field and accepts null expected result to clear it. Step UUIDs remain stable across edits and reorders; deleting a step compacts positions. Reorder requires the full current set of step UUIDs exactly once. If membership is stale, read the scenario again and deliberately submit the current complete order. Do not assume multiple tool calls form a transaction, and do not automatically replay a create or append after an uncertain response.

Scenario and evidence reads are scoped to `projectId`; a scenario outside that project is not returned. The actions do not accept generated Markdown as input.

MCP authentication failures occur at the transport boundary. Input/schema or protocol errors may be returned before a handler runs. Handler failures use the tool error response convention (`isError: true` with text); exact text depends on the failure. Check protocol errors and `isError` rather than assuming every error has the same envelope or message. Success data is serialized in MCP text content; parse the text according to your client SDK.

See the [general MCP tool reference](tools.md) for other registered operations and [scenario authoring](../guides/test-scenarios.md) for the web workflow.
