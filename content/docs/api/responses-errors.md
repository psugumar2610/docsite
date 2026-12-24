---
title: "Responses and Errors"
description: "Response shapes, status codes, validation errors, and rate-limit behavior."
weight: 70
---

## Status codes

| Code | Meaning | Client action |
| --- | --- | --- |
| 200 | Read or update succeeded | Use returned data |
| 201 | Resource created | Store returned ID |
| 400 | Invalid input | Correct named fields |
| 401 | Authentication missing or invalid | Obtain a valid token |
| 403 | Permission denied | Review role and tenant scope |
| 404 | Resource not found or not visible | Verify ID and access |
| 409 | Conflict, such as duplicate reference | Resolve current state |
| 422 | Valid JSON violates business rule | Correct the requested operation |
| 429 | Rate limit exceeded | Wait according to `Retry-After` |
| 500/503 | Temporary service failure | Retry safe requests with backoff |

## Error format

```json
{
  "error": {
    "code": "validation_failed",
    "message": "One or more fields need attention.",
    "details": [{"field":"name","issue":"must not be empty"}],
    "requestId": "req_demo_7c91"
  }
}
```

Messages are safe for clients and do not include stack traces or secret values. Log the request ID, not the bearer token.

## Rate limits

The illustrative default is 120 requests per minute per client, subject to endpoint policy. A `429` response may include `Retry-After` seconds and `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` headers. Apply exponential backoff with jitter; do not retry in a tight loop. Exact limits for a real deployment must be confirmed with its operator.
