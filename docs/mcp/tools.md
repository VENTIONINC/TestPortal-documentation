---
title: MCP tools and action discovery
description: Use the selected registered Test Portal tools and understand inputs and side effects.
slug: /mcp/tools
sidebar_position: 3
---

# MCP tools and action discovery

After [connecting](getting-started.md), call `tools/list`. The public backend exposes individual tools such as `check-status` and `get-results`. Call them by their listed names and schemas. The action IDs and examples below apply to instances that advertise `testportal-find-action` and `testportal-execute-action`.

Replace the sample UUIDs with IDs from the intended project. Read-only queries are a useful starting point before enabling any operation that writes data.

For guided TMS workflows, see the [TMS workflow prompt](prompts.md).

Call discovery with `{}` for an overview, with `{"query":"manual step outcome","area":"tms","limit":3}` for bounded search, or with `{"actionId":"testportal-get-results"}` for an exact contract. Areas are `core` and `tms`; shared project, status and time actions belong to both. Search returns at most five definitions (default three), with `hasMore` indicating further matches. A query and action ID cannot be combined; limit applies only to queries.

## Migrate existing clients

When moving to an instance that exposes only the discovery and execution tools, update saved direct calls to use the action interface. For example, call `testportal-execute-action` with `{"actionId":"testportal-check-status","arguments":{}}`. Reconnect after deployment and check the new catalog.

Action arguments, service responses, authentication, project scoping, prompt identifiers and the endpoint remain unchanged. Discovery is marked read-only. The executor is conservatively marked potentially destructive and non-idempotent; individual action effects are metadata, not native per-action MCP annotations. Check when your MCP client asks for approval before it executes an action.

## Read actions {/*#read-tools*/}

All listed inputs are required unless marked optional.

| Action ID | Inputs | Expected result |
| --- | --- | --- |
| `testportal-check-status` | `{}` | Status `ok`, timestamp and service name; not a database health probe |
| `testportal-current-time` | `{}` | UTC ISO date and timestamp |
| `testportal-get-available-projects` | `{}` | Active projects as an array of `{id, name}`; use a returned `id` for project-scoped calls |
| `testportal-get-issues` | `projectId`; optional `category`, `name`, `page`, `limit`, `statFrom`, `statTo` | Issues with category and linked-result category summaries |
| `testportal-get-issue-by-id` | `issueId`, `projectId` | One issue and category summary |
| `testportal-get-results` | `projectId`; optional filters below | Matching results with pagination |
| `testportal-get-result-by-id` | `resultId`, `projectId` | Result with execution/error details |
| `testportal-get-results-stats` | `projectId`; optional `dates` | Status/entity counts and error/issue statistics |
| `testportal-get-execution-by-id` | `executionId`, `projectId` | Execution details |
| `testportal-get-spec-by-id` | `specId`, `projectId` | Spec details and normalized tags |
| `testportal-list-specs` | `projectId`; optional `search`, `page`, `limit` | Paginated project Specs, including those without Results |
| `testportal-get-result-error-by-id` | `resultErrorId`, `projectId` | Error details |
| `testportal-get-assumption-by-id` | `assumptionId`, `projectId` | Issue/error association details |

`testportal-get-issues` accepts category `bug`, `infra`, `performance`, `script` or `other`; pagination fields **are strings**, with schema defaults `"1"` and `"10"`. Statistics bounds `statFrom`/`statTo` are ISO datetimes.

`testportal-get-results` filters are optional strings `tag`, `specId`, `specFile`, `specName`, `environment`, `type`, `status`, `from`, `to`, plus `dates` as an array of strings. Its `page` and `limit` **are numbers**, with schema defaults 1 and 1000. Use ISO dates for date filtering and send an explicit small limit when exploring.

`testportal-list-specs` is available in both core and TMS. It searches trimmed, case-insensitive literal substrings of key, title and file. Its numeric `page` and `limit` default to 1 and 30, with a maximum limit of 100. The response contains `projectId`, `specs`, `total`, `page`, `limit`, and `totalPages`. Specs contain UUID `id`, `projectId`, `key`, `title`, `file`, timestamps, normalized `tags` and `annotations`. Use `id` as `specId` for links; the project-local `key` is a separate identity. There is no new REST listing endpoint. See the [automation link workflow](test-scenarios.md#automation-links).

To find Specs matching `login`, pass these arguments to `testportal-execute-action`:

```json
{"actionId":"testportal-list-specs","arguments":{"projectId":"11111111-1111-4111-8111-111111111111","search":"login","page":1,"limit":30}}
```

To retrieve the first ten failed results, send this MCP `tools/call` payload. The client handles the transport and session.

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-get-results",
    "arguments": {
      "projectId": "11111111-1111-4111-8111-111111111111",
      "status": "failed",
      "page": 1,
      "limit": 10
    }
  }
}
```

For issues, note the different pagination types:

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-get-issues",
    "arguments": {
      "projectId": "11111111-1111-4111-8111-111111111111",
      "category": "bug",
      "page": "1",
      "limit": "10"
    }
  }
}
```

## Actions that change data {/*#tools-that-change-data*/}

Run these only for intended changes in a project you are authorized to manage. Automated review can depend on instance analysis configuration. An **assumption** is a proposed association between an issue and a result error; confirming an association is distinct from the test's pass/fail status.

| Action ID | Required inputs | Optional inputs | Effect/result |
| --- | --- | --- | --- |
| `testportal-create-issue` | `name`, `category`, `projectId` | `description`, `portal`, `service`, `ticket` | Creates and returns an issue; same category values as above |
| `testportal-create-assumption` | `issueId`, `resultErrorId` | `madeBy`, `isConfirmed`, `description`, `hypothesis`, `evidence` | Creates and returns an issue/error association |
| `testportal-update-assumption` | `assumptionId`, `madeBy` | `isConfirmed`, `description`, `hypothesis`, `evidence` | Updates an association; **`isConfirmed: false` deletes it** |
| `testportal-assign-issue-to-result-error` | `resultErrorId`, `assumptionId` | None | Assigns the issue through an existing assumption; returns updated error |
| `testportal-review-result-error` | `resultErrorId` | None | Runs automated review and can create associations; returns reviewed error |
| `testportal-bulk-review-result-errors` | `errorIds` (array of UUID strings) | None | Reviews errors in a batch; returns per-batch outcomes/counts |

For `testportal-update-assumption`, send `madeBy: "user"`; the service rejects other nonempty values even though the schema accepts a string. Reviewer identity comes from the authenticated MCP session. `isConfirmed` is boolean and description/hypothesis/evidence fields are strings. Do not treat rejection (`false`) as a reversible draft update.

To create an issue in a test project, supply its name, category and project ID.

```json
{
  "name": "testportal-execute-action",
  "arguments": {
    "actionId": "testportal-create-issue",
    "arguments": {
      "projectId": "11111111-1111-4111-8111-111111111111",
      "name": "Example checkout failure",
      "category": "bug",
      "description": "Synthetic example; replace with reviewed failure details."
    }
  }
}
```

## Response and error handling

Results use MCP `content` text blocks containing serialized JSON. Mutation responses can prepend a success message; do not assume every text block parses directly as JSON. Read the status and generated timestamp from the `testportal-check-status` response:

```json
{
  "content": [{
    "type": "text",
    "text": "{\"status\":\"ok\",\"timestamp\":\"2026-10-20T10:00:00.000Z\",\"service\":\"test-portal-server\"}"
  }]
}
```

Unknown action IDs and invalid action arguments produce `isError: true` with a JSON error kind and, for invalid arguments, field paths and messages. An exact lookup with the wrong area returns `area_mismatch`. Invalid public envelopes produce MCP validation errors. Handler failures retain their existing text, such as `Error fetching results: ...`. Check protocol errors and tool `isError` before using the result. A bulk review's overall response is not proof every item succeeded: inspect its item/count outcomes.

Mock tools and unregistered exports are excluded. If a name is absent from live discovery, check the deployed version with the maintainer instead of guessing a replacement endpoint. Use [UI guides](../guides/issues.md) to inspect resulting issue associations.

For project-scoped scenario operations, see [Test Scenario actions](test-scenarios.md). Check live discovery for the actions available on your instance.

For manual execution and history actions, see [Manual test runs over MCP](manual-test-runs.md). They record client-observed outcomes and require explicit completion; check live discovery before relying on deployed availability.

To reuse browser, device and environment settings across runs, [manage environment profiles over MCP](manual-test-runs.md#manage-environment-profiles). Check which profile actions your instance exposes.
