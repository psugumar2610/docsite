---
title: "Troubleshooting"
description: "Diagnose local startup, authentication, and request failures safely."
weight: 70
---

| Issue | Check | Resolution |
| --- | --- | --- |
| Local port occupied | Inspect local listener | Change local port or stop your own conflicting process |
| Configuration rejected | Compare required setting names | Correct local configuration; do not disclose secret values |
| Token returns 401 | Verify issuer, audience, expiry, environment | Obtain a fresh token from the approved issuer |
| Request returns 403 | Verify role and organization scope | Ask the organization owner to review the grant |
| Slow response | Check request ID and client timing | Retry only safe operations and report evidence |

Include sanitized output, runtime versions, and reproduction steps. Do not attach environment dumps, real customer records, or bearer tokens.
