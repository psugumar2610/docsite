---
title: "API Overview"
description: "API conventions, versions, environments, and a first request."
weight: 10
---

NovaCore REST API uses resource-oriented URLs and JSON request and response bodies. Version 1 is identified by the `/v1` path. Clients should tolerate additive response fields and must not depend on object key order.

## Base URLs

| Environment | Base URL |
| --- | --- |
| Sandbox | `https://sandbox.api.novacore.example/v1` |
| Production | `https://api.novacore.example/v1` |

These reserved `.example` domains are documentation examples, not resolvable service addresses.

## Conventions

IDs are opaque strings. Timestamps use ISO 8601 UTC. List responses include `data` and `pagination`. Supply a unique `Idempotency-Key` for retriable writes. Responses include `X-Request-Id`; include it in support requests.

## First request

```bash
curl --request GET \
  --url 'https://sandbox.api.novacore.example/v1/organizations?limit=2' \
  --header 'Authorization: Bearer YOUR_SANDBOX_TOKEN' \
  --header 'Accept: application/json'
```

Replace the example token string with a short-lived credential issued through the approved sandbox process. Never use a production token in a demo or local environment.
