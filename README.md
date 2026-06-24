This is a single-commit test-automation project using Microsoft Playwright (@playwright/test v1.61) and Claude Haiku with TypeScript support. It's set up as a Node.js project (type: module) with the test script simply running playwright test.

The repo contains:

tests/ — the actual Playwright test specs

playwright.config.cjs — Playwright configuration

playwright-report/ and test-results/ — generated HTML reports and result artifacts from test runs

node_modules/ — committed dependencies (not gitignored)

TEST_EVIDENCE_REPORT.html / .md, TEST_EVIDENCE_RESULTS.json, TEST_EXECUTION_SUMMARY.md — custom test-evidence/reporting docs summarizing test runs
