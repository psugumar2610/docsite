---
title: "Request Conventions"
description: "HTTP methods, headers, query parameters, and JSON request-body rules."
weight: 50
---

## HTTP methods

| Method | Typical use | Retry note |
| --- | --- | --- |
| GET | Read a resource or collection | Safe to retry |
| POST | Create a resource or submit an action | Retry with the same idempotency key |
| PATCH | Update selected fields | Retry with the same key where supported |
| DELETE | Remove or deactivate a resource | Confirm endpoint semantics before retry |

## Headers

| Header | Required | Purpose |
| --- | --- | --- |
| `Authorization` | Yes | Bearer access token |
| `Accept` | Recommended | `application/json` |
| `Content-Type` | For JSON body | `application/json` |
| `Idempotency-Key` | Recommended on writes | Prevents duplicate effects |
| `X-Request-Id` | Response header | Correlation ID for support |

## Query parameters

Collection endpoints accept `limit` (1–100, default 20), `cursor` (opaque continuation token), and documented filters such as `status`. Unknown parameters are ignored only when the endpoint contract says so. Encode query values using standard URL encoding.

## Request body

Send valid UTF-8 JSON with fields documented for the operation. Unknown fields are rejected with `400` to catch client mistakes. Timestamps use UTC ISO 8601. Do not send fields whose values you do not control.
