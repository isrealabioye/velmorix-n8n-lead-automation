# Velmorix n8n lead automation

[![CI](https://github.com/isrealabioye/velmorix-n8n-lead-automation/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/isrealabioye/velmorix-n8n-lead-automation/actions/workflows/ci.yml)

Existing fictional-data workflow: validation, deduplication, qualification, routing, simulated reply drafts and a management report. Inactive by default; sends no emails or other outbound communications.

## Test
```sh
node test.mjs
```
The script runs the exported code-node transformations against the saved expected output. It checks output equality; it does not simulate n8n trigger runtime or prove a production installation.

## Controlled deployment
Import workflow.json into an authorized n8n instance and run manually using fictional records only. Confirm the management report matches examples-expected-output.json. In production, build a separate approved workflow with an authenticated intake, secrets stored in n8n credentials, consent and data retention policies, input limits, durable idempotency, monitoring and error handling. Test against approved staging data before enabling an authenticated trigger. Require manual approval before any outbound messages or customer commitments. Export workflow revisions and back up the authorized database before changes; deactivate and revert to the previous approved revision on failure.

No live n8n access, customer details, credentials or production sending is included.

## Continuous integration

GitHub Actions runs the local validation workflow on pushes, pull requests and manual dispatch. CI uses an ephemeral GitHub-hosted Linux runner, sample data and read-only/no-deploy checks. It never connects to production hosts or creates cloud resources. CI is not evidence of a live production deployment.

## Architecture / validation flow

![Architecture diagram](docs/architecture.png)

Fictional-data transformation tested; no live n8n instance or outbound messages.
