---
title: "Troubleshooting"
description: "Symptom-led diagnosis for common local and API issues."
weight: 130
---

| Symptom | Likely cause | Safe check | Next step |
| --- | --- | --- | --- |
| `401` | Missing, expired, or wrong-audience token | Check expiry and audience without sharing token | Request new sandbox token |
| `403` | Role or tenant mismatch | Confirm account and resource scope | Ask owner to review access |
| `429` | Request budget exceeded | Read `Retry-After` | Back off with jitter |
| `5xx` | Service or dependency issue | Retry safe read once; retain request ID | Check status and contact support |
| Service will not start | Missing setting or port conflict | Read sanitized startup message | Validate local configuration |

Include timestamp, environment, endpoint, request ID, client version, and reproduction steps. Remove tokens, secrets, and personal information. Do not repeat a non-idempotent write while its outcome is unknown.
