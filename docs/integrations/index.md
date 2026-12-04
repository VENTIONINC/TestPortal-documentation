---
title: Integrations
description: Find the report format and conversion guide for each of the nine supported frameworks.
slug: /integrations
sidebar_position: 1
---

# Integrations

Match your test runner’s output to a source format in the table. Use the corresponding CLI provider to convert the report to CTRF, check the results, and upload the file to your project.

## Framework reports {/*#guides*/}

| Framework | CLI provider | Source report |
| --- | --- | --- |
| [Playwright](playwright.md) | `playwright` | Playwright JSON reporter output |
| [Jest](jest.md) | `jest` | Jest JSON with file-path normalization |
| [Cypress](cypress.md) | `cypress` | Mochawesome JSON with suite and title normalization |
| [JUnit](junit.md) | `junit` | JUnit XML |
| [Vitest](vitest.md) | `vitest` | Vitest JSON |
| [NUnit](nunit.md) | `nunit` | NUnit 3 result XML |
| [Mocha](mocha.md) | `mocha` | Mocha JSON with explicit outcome flags |
| [pytest](pytest.md) | `pytest` | pytest-json-report JSON |
| [TestNG](testng.md) | `testng` | Native TestNG results XML |

## Publish reports

After checking your converted file, [upload it with cURL and verify acceptance](../api/report-upload.md#submit-and-assert-acceptance). To automate these steps in CI, follow [Publish reports with GitHub Actions](github-actions.md). See [CTRF reports in Test Portal](ctrf.md) for the converted format.

See [troubleshooting](../troubleshooting.md) for symptoms and resolutions.
