---
title: CLI
description: Understand the Test Portal integration CLI and how it handles reports.
slug: /cli
sidebar_position: 1
---

# CLI

The integration package is `@vention-test-portal/test-portal-integration-cli`. Its installed executable is `test-portal-cli`. The package declares GitHub Packages as its publication registry, so confirm package access before installing it in your environment.

## Conversion and submission

See [CTRF reports in Test Portal](../integrations/ctrf.md) for the converted file structure. The CLI requires an input file and a provider type. It can write CTRF to a file, print it to standard output, or send it to a webhook. To upload, pass the URL with `--webhook` or set `TEST_PORTAL_URL`. The CLI reads the project upload key from `TEST_PORTAL_API_KEY`.

Setting a webhook URL enables submission even when you also request file output. Use an environment without a configured webhook when you want local conversion only.

## Confirm upload success

If a webhook request fails, the CLI logs `Webhook failed` and can still exit with status 0. For automated uploads, [check the HTTP response and processed test count](../api/report-upload.md#submit-and-assert-acceptance).

See the [integration overview](../integrations/index.md) for source formats and the [API overview](../api/index.md) for upload authentication.

## Guides

- [Install the CLI](installation.md)
- [Configure the CLI](configuration.md)
- [Command reference](commands.md)

See [troubleshooting](../troubleshooting.md) for symptoms and resolutions.
