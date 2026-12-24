---
title: "System Requirements"
description: "Baseline workstation and service requirements for the demo application."
weight: 30
---

A development workstation needs a supported operating system, Git, the repository's pinned language runtime, an editor, and enough disk space for dependencies and synthetic fixtures. Container tooling may be required by the actual project; confirm from its checked-in configuration.

## Runtime baseline

| Requirement | Guidance |
| --- | --- |
| Network | Approved access to source and sandbox endpoints |
| Credentials | Individual identity and least-privilege sandbox grant |
| Storage | Encrypted device storage for approved local secrets |
| Clock | System time synchronized for token validation |
| Browser | Current supported browser for the console |

Production sizing depends on traffic, availability targets, and measured load. Treat benchmarked deployment specifications as authoritative; this table is an onboarding baseline, not a capacity plan.
