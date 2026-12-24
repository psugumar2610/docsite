---
title: "Configuration Guide"
description: "Configuration precedence and safe handling of NovaCore settings."
weight: 100
---

Runtime configuration lets one artifact run across environments. Typical precedence is command-line override, environment variable, mounted configuration, then non-sensitive default; verify this for the actual service.

| Setting | Example | Secret? | Purpose |
| --- | --- | --- | --- |
| `APP_ENV` | `local` | No | Environment behavior |
| `API_PORT` | `8080` | No | Listen port |
| `DATABASE_URL` | Managed connection | Yes | Database access |
| `TOKEN_ISSUER` | Identity URL | No | Expected issuer |
| `LOG_LEVEL` | `info` | No | Log verbosity |

Validate settings at startup without exposing sensitive values. Rotate credentials through the secret manager, redeploy, and verify health. Never commit `.env` or paste tokens into tickets.
