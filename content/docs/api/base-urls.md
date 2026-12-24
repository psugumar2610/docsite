---
title: "Base URLs"
description: "Select the correct fictional sandbox or production API origin."
weight: 40
---

| Environment | Origin | Data |
| --- | --- | --- |
| Sandbox | `https://sandbox.api.novacore.example` | Synthetic test records |
| Production | `https://api.novacore.example` | Live customer records |

Append `/v1` and a resource path. The `.example` top-level domain is reserved for documentation; these addresses do not host an API. A real deployment should replace them with environment URLs from its administrator.

Do not send production credentials to sandbox, and do not test write operations against production without an approved change and customer-impact review.
