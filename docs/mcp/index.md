---
title: MCP
description: Understand the Test Portal MCP connection and authentication requirements.
slug: /mcp
sidebar_position: 1
---

# MCP

Test Portal exposes an MCP endpoint at `/api/v2/mcp` on your backend instance. It uses Streamable HTTP and requires an MCP token in an `Authorization: Bearer` header.

## Prepare a connection

Obtain an MCP token through the web application's MCP settings. Configure your MCP client with the backend endpoint and the required authorization header using that client's supported format.

See [Connect a client](getting-started.md#generate-a-token) for token replacement, revocation, and account suspension guidance, including how to restore access.

An upload API key is intended for report submission and does not replace an MCP token.

## Available operations

Call `tools/list` to discover the tools on your instance. The public backend exposes individual tools. On instances with `testportal-find-action` and `testportal-execute-action`, look up the action contract before invoking it.

Deployed versions can differ. Use live discovery to determine what your instance supports.

## Guides

- [Connect a client](getting-started.md)
- [MCP tools and action discovery](tools.md)
- [Test Scenario actions](test-scenarios.md)
- [Manual test runs over MCP](manual-test-runs.md)
- [TMS Workflow Assistant prompt](prompts.md)

See [troubleshooting](../troubleshooting.md) for symptoms and resolutions.
