---
title: "Business Requirements"
description: "Functional requirements, acceptance rules, and traceability for release 2.4."
weight: 20
---

## Scope

Authorized service teams can create organizations, manage named users, assign products to subscriptions, and inspect changes.

| ID | Requirement | Acceptance evidence | Priority |
| --- | --- | --- | --- |
| BR-01 | Create an organization with unique external reference | Duplicate returns 409; valid creation returns 201 | Must |
| BR-02 | Invite a user to an active organization | Pending invitation records initiating actor | Must |
| BR-03 | Restrict users to authorized organization resources | Cross-organization request returns 403 | Must |
| BR-04 | Retrieve subscription status and product | Response includes status, dates, product ID | Must |
| BR-05 | Carry a correlation ID on changes | ID appears in response and audit event | Should |
| BR-06 | Retry safely after network timeout | Same idempotency key makes no duplicate | Should |

## Quality requirements

Target p95 read latency is below 400 ms under normal sandbox load. Monthly availability target is 99.9%, excluding announced maintenance. Transport uses TLS 1.2 or later. Sensitive values never enter logs. Security reviews role changes quarterly.

## Assumptions

Organization IDs are immutable. Email addresses are unique within a tenant. API clients use short-lived bearer tokens. Product removal preserves historical subscriptions.
