---
title: "Installation"
description: "Install a local NovaCore development environment from a clean checkout."
weight: 20
---

Use the prerequisites and verified commands in your repository README. The workflow is: install supported runtime, clone the project, create ignored local configuration, install from lockfile, start local dependencies, migrate a local database, load synthetic fixtures, and run checks.

```text
checkout → configure local settings → install locked dependencies
         → start local services → migrate → load fixtures → verify health
```

Do not use production data in a workstation. Ask the project owner to confirm commands and runtime versions before onboarding.
