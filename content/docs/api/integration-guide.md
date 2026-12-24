---
title: "API Integration Guide"
description: "A safe client workflow for credentials, retries, pagination, and observability."
weight: 80
---

## Integration checklist

1. Register a sandbox client and request only required scopes.
2. Store client credentials in an approved secret manager.
3. Obtain short-lived access tokens and refresh them before expiry.
4. Send JSON requests over HTTPS and include a request correlation ID in support cases.
5. Use idempotency keys on writes and bounded exponential backoff on transient failures.
6. Follow pagination cursors until the API returns no next cursor.
7. Monitor status codes and latency without logging tokens or personal data.

```javascript
const response = await fetch(
  "https://sandbox.api.novacore.example/v1/organizations?limit=20",
  {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json"
    }
  }
);
if (!response.ok) {
  // Capture status and X-Request-Id; never print the token.
  throw new Error(`NovaCore request failed: ${response.status}`);
}
const result = await response.json();
```

The host and token are illustrative. Keep secrets outside source code, distinguish sandbox from production configuration, and test error paths using synthetic data. For a timeout on a write, reuse the same idempotency key and inspect the resource state before retrying with a new key.
