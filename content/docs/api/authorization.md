---
title: "Authorization"
description: "Tenant-scoped roles, permissions, and access-denied behavior."
weight: 30
---

After authentication, NovaCore evaluates the caller's role, requested action, and organization scope. Organization owners may manage resources in their own organization. Analysts have read-only subscription access. Support operators require a case-linked, time-limited grant.

A valid identity without the required permission receives `403 Forbidden`. Resource identifiers do not override tenant boundaries. Use least-privilege scopes and review access periodically. Never infer authorization from a hidden UI control; the API checks it on every request.
