---
title: "Feature Guides"
description: "How to work with organizations, users, subscriptions, and audit history."
weight: 50
---

## Organizations

Create an organization only after confirming its external reference with the business owner. Keep the returned immutable ID for later requests.

## User invitations

Invite named users with the minimum role needed. Confirm the email and organization before submission. An invitation is not active access until accepted through the identity flow.

## Subscriptions

Read current state before making changes. Use idempotency keys for create operations and confirm product availability. A cancelled subscription is not reactivated in this demo contract.

## Audit history

Use the correlation ID to connect a state change to its support case. Audit records are append-only and should be accessed only by approved roles.
