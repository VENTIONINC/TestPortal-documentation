---
title: Report Upload API
description: Understand the public report-upload interfaces and their credentials.
slug: /api
sidebar_position: 1
---

# Report Upload API

Test Portal accepts CTRF from all [supported CLI providers](../integrations/index.md#guides). A separate endpoint accepts raw Playwright JSON directly.

## Upload credentials

For API-key uploads, send the project’s upload key in the `X-API-Key` header. The API selects the destination project from the key. For JWT-authenticated uploads, include the destination project ID in the `projectId` form field.

Attach the JSON file to the multipart form field named `report`. The maximum file size is 50 MiB.

## Choose the correct interface

The integration CLI converts framework reports to CTRF before submission. Configure it with a CTRF upload endpoint, rather than a raw framework JSON endpoint.

An MCP connection uses its own Bearer token. See the [MCP overview](../mcp/index.md).

## Guides

- [Authentication](authentication.md)
- [Upload reports](report-upload.md)

See [troubleshooting](../troubleshooting.md) for symptoms and resolutions.
