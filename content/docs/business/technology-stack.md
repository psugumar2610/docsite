---
title: "Technology Stack"
description: "Illustrative runtime layers and support ownership."
weight: 50
---

This illustrative stack must be replaced with verified versions and support policies before use in a real project.

| Layer | Demo choice | Purpose | Owner |
| --- | --- | --- | --- |
| Edge | HTTP reverse proxy | TLS, routing, limits | Platform Operations |
| Services | Go domain services | API and business rules | Engineering |
| Web console | TypeScript client | Customer workflows | Product Engineering |
| Persistence | Relational database | Tenant and subscription records | Data Platform |
| Eventing | Managed message broker | Audit delivery | Platform Operations |
| Observability | Metrics, logs, traces | Diagnosis | SRE |

## Change process

The engineering lead reviews runtime upgrades for compatibility and security support. Release notes record migration steps, rollback limits, and an owner. Verify the actual deployment inventory before planning changes.
