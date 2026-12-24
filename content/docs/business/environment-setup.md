---
title: "Environment Setup"
description: "Environment boundaries, access requests, and local prerequisites."
weight: 80
---

| Environment | Intended use | Data | Access path |
| --- | --- | --- | --- |
| Local | Development | Generated fixtures | Developer workstation |
| Test | Automated validation | Synthetic records | Approved team identity |
| Sandbox | Partner integration | Synthetic tenant data | Sandbox client |
| Production | Live operations | Customer data | Audited privileged access |

## Request access

A manager requests identity, role, environment, business reason, and expiry. The environment owner approves least privilege. Store local values in ignored `.env` or an approved secret manager, never in source control.

## Local prerequisites

Use supported operating system and runtime versions recorded by the project. Install dependencies from its lockfile. Verify sandbox host and account with the owner; demo hostnames are fictional.
