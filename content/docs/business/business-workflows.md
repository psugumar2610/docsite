---
title: "Business Workflows"
description: "Organization onboarding and subscription-change workflows."
weight: 60
---

## Organization onboarding

1. Customer Success confirms organization name, external reference, and contact.
2. An operator creates it through the console or `POST /v1/organizations`.
3. The system checks uniqueness and returns a stable ID.
4. The operator invites a user; the invitee accepts through identity.
5. Customer Success verifies access and records completion.

A duplicate external reference is resolved with the account owner; operators do not invent suffixes to bypass a warning.

## Subscription change

{{< image src="images/subscription-workflow.svg" alt="Subscription change sequence: an operator submits a change, the API verifies scope and state, an audit event is written, and the result returns with a request ID." >}}

Pending subscriptions may be activated; cancelled subscriptions cannot be reactivated in this release. After a timeout, retry with the same idempotency key and check state.
