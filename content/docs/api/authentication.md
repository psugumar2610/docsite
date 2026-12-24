---
title: "Authentication"
description: "Obtain and send a short-lived OAuth bearer token."
weight: 20
---

The API accepts OAuth 2.0 bearer access tokens issued by the configured identity provider. A service integration uses its registered client identity and the least-privilege scopes approved for its environment.

## Send a token

Include the header on every request:

```http
Authorization: Bearer eyJ...example
Accept: application/json
```

The token above is intentionally incomplete and unusable. Do not place tokens in URLs, source control, browser storage for service credentials, or support tickets. Refresh credentials before expiry and cache them only in an approved secure store.

## Token failures

A missing, expired, malformed, or wrong-audience token returns `401 Unauthorized`. Check token issuer, audience, expiry, and environment without sharing the token. Authentication proves client identity; it does not grant access to every organization.
