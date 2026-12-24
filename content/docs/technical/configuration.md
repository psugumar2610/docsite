---
title: "Configuration"
description: "Environment configuration and safe secret rotation patterns."
weight: 40
---

Use environment-specific configuration outside the application artifact. Store non-secret defaults in versioned configuration and sensitive values in a secret manager. Validate required settings at process startup.

```dotenv
APP_ENV=local
API_PORT=8080
LOG_LEVEL=debug
# Set DATABASE_URL through the approved local secret workflow.
```

This sample intentionally omits credentials. Keep local environment files ignored by Git. During rotation, provision the new value, deploy it, verify health, and revoke the old credential according to the owning team's procedure.
