---
title: Install the CLI
description: Install the integration CLI with the correct package registry and executable.
slug: /cli/installation
sidebar_position: 2
---

# Install the CLI

The CLI requires Node.js 18 or newer. Use a maintained Node.js release.

## Registry access

To install the CLI from GitHub Packages, use a GitHub token with read access to `@vention-test-portal/test-portal-integration-cli`.

Add the scoped GitHub Packages registry to your user npm configuration (`~/.npmrc`). `${NPM_TOKEN}` is a variable reference; supply it securely in the shell or CI secret store, never as a committed token value.

```ini
@vention-test-portal:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

Install CLI 1.1.2:

```bash
npm install --global @vention-test-portal/test-portal-integration-cli@1.1.2
```

The npm registry token downloads the package. The separate Test Portal upload API key submits reports. See [authentication](../getting-started/authentication.md).

## Verify installation

```bash
node --version
test-portal-cli --version
test-portal-cli --help
```

Check that `--version` prints `1.1.2` and that `--help` lists `--input` and `--type` as required options. The help banner displays `test-convert`. Run commands with the installed executable `test-portal-cli`.

If npm returns 401/403/404, confirm the scoped registry, package/version availability, token permission and any organization access requirements with the package maintainer. If the command is missing, check npm's global executable directory is on `PATH`. Continue with [configuration](configuration.md) and [your first report](../getting-started/first-report.md).
