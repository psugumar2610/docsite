---
title: "FAQs"
description: "Answers to common onboarding and integration questions."
weight: 100
---

### Are the sample API hosts live?

No. The reserved `.example` domains and data are illustrative and do not host NovaCore.

### Where do I get a token?

Request a sandbox client through your platform administrator or identity team. Never use a credential copied from documentation.

### Why did I receive 403 instead of 401?

The token may be valid, but the identity lacks permission for that action or tenant. Ask the organization owner to review role and scope.

### How should I retry a timed-out write?

Reuse its original idempotency key and inspect the resulting resource state. Do not create a new key until the first outcome is understood.

### Where should I report a production issue?

Use your organization's incident channel and include timestamp, environment, endpoint, and request ID. Remove secrets and customer data.
