---
title: "Application Architecture"
description: "Application modules, request lifecycle, and maintainability rules."
weight: 40
---

The console calls the same public API available to partners, keeping access rules consistent.

| Module | Responsibility | Owns |
| --- | --- | --- |
| Identity | Token validation and role claims | Login session and client grants |
| Organizations | Profile and membership | Organization records |
| Catalogue | Product descriptions | Product definitions |
| Subscriptions | Product assignment and lifecycle | Subscription state |
| Audit | Immutable privileged-change record | Audit events |

## Write lifecycle

A request is validated at the edge, dispatched to its owning module, checked for tenant scope and role, and applied transactionally. The module emits an audit event. Responses include a stable ID and correlation ID.

## Design rules

Modules do not read one another's tables directly. Schemas are additive within a major version. Migrations stay compatible during rolling deployment. Health checks reflect ability to serve requests.
