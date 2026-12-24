---
title: "Installation Guide"
description: "Repeatable local setup workflow for the NovaCore service repository."
weight: 90
---

This illustrative workflow assumes a repository lockfile and local configuration example. Adapt commands to the real project.

1. Install supported runtime and Git through the approved software process.
2. Clone the repository and switch to the documented release branch.
3. Copy `.env.example` to ignored `.env`; use approved local values.
4. Install dependencies using the lockfile-enforcing command.
5. Run migrations against a local database and load synthetic fixtures.
6. Start the service and check its health endpoint.

```bash
git clone https://example.invalid/novacore/service.git
cd service
cp .env.example .env
make dev
```

Confirm local health, fixture loading, and unit checks. Share sanitized errors and runtime version with engineering, never secrets or customer data.
