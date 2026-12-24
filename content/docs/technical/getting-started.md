---
title: "Getting Started"
description: "A short path from local setup to a first sandbox API read."
weight: 10
---

## Before you begin

You need Git, an editor, and a NovaCore sandbox identity. The demo hosts under `.example` are reserved and cannot be contacted. Replace them with the values provided by your real platform administrator.

## First read request

1. Obtain an approved sandbox token and keep it in your local secret store.
2. Set your API base URL to the sandbox origin.
3. Request a small organization list with the documented authorization header.
4. Confirm the response has a request ID and expected tenant-scoped records.

```bash
curl --get "$NOVACORE_API_URL/v1/organizations" \
  --header "Authorization: Bearer $NOVACORE_TOKEN" \
  --header "Accept: application/json"
```

Never paste a real token into a terminal transcript, screenshot, or issue. Continue with the [API overview]({{< relref "/docs/api/overview" >}}).
