---
title: "Developer Guide"
description: "Engineering conventions for safe NovaCore API and service changes."
weight: 60
---

## Working agreements

Keep modules aligned to business capabilities. Additive API changes are preferred within a major version. Validate input at boundaries, enforce tenant authorization in the owning service, and emit structured audit events for state changes.

## Change workflow

1. Create a focused branch and link the work item.
2. Add tests at the service boundary and for relevant error paths.
3. Run format, static checks, and the project test suite.
4. Review schema and migration compatibility with rolling releases.
5. Document observable behavior and operational impact.
6. Request peer review and follow the release process.

## Observability

Use structured logs with request IDs. Metrics should avoid high-cardinality personal or tenant values. Never log credentials or raw authorization headers. Document new alerts with an owner and response action.
