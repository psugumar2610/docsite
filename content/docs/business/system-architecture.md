---
title: "System Architecture"
description: "Service boundaries, trust boundaries, and operational dependencies."
weight: 30
---

NovaCore uses a service-oriented design with a web console, versioned REST edge, domain services, and managed persistence.

{{< image src="images/system-architecture.svg" alt="NovaCore system context diagram showing console and partner requests passing through the API gateway to domain services, storage, and monitoring." >}}

## Request path

The gateway terminates TLS, applies limits, validates token shape, and assigns a request ID. Domain services enforce tenant ownership and role policy. State changes publish an audit event; the response returns after commit.

## Trust and resilience

Customer data is partitioned by organization ID. Support access is time-limited, ticket-linked, and audited. Secrets are injected from a secret store. Services use bounded timeouts and retry only safe transient operations. Writes accept idempotency keys.
