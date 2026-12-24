---
title: "API Endpoints"
description: "Eight core NovaCore endpoints with request fields and response examples."
weight: 60
---

All examples use fictional IDs and the reserved `.example` domain. Send `Authorization`, `Accept: application/json`, and `Content-Type: application/json` when including a body. Every successful response also includes an `X-Request-Id` header.

## Organizations

{{< endpoint method="GET" path="/v1/organizations" summary="List organizations visible to the caller." >}}
Query: `limit` (1–100), `cursor` (opaque). Response: `200`.
```json
{"data":[{"id":"org_demo_01","name":"Northwind Research","status":"active"}],"pagination":{"nextCursor":null}}
```
{{< /endpoint >}}

{{< endpoint method="POST" path="/v1/organizations" summary="Create an organization in the caller's permitted scope." >}}
Required fields: `name`, `externalReference`. Send an `Idempotency-Key`. Response: `201`.
```json
{"name":"Northwind Research","externalReference":"NW-DEMO-01"}
```
```json
{"data":{"id":"org_demo_01","name":"Northwind Research","status":"active","createdAt":"2026-04-12T09:30:00Z"}}
```
{{< /endpoint >}}

## Users

{{< endpoint method="GET" path="/v1/organizations/{organizationId}/users" summary="List users in an authorized organization." >}}
Query: `limit`, `cursor`, optional `status`. Response: `200`.
```json
{"data":[{"id":"usr_demo_12","email":"alex@example.invalid","role":"analyst","status":"active"}],"pagination":{"nextCursor":null}}
```
{{< /endpoint >}}

{{< endpoint method="POST" path="/v1/organizations/{organizationId}/users" summary="Invite a user to an organization." >}}
Required fields: `email`, `role`. Roles: `owner`, `analyst`. Response: `201`.
```json
{"email":"alex@example.invalid","role":"analyst"}
```
```json
{"data":{"id":"usr_demo_12","email":"alex@example.invalid","role":"analyst","status":"invited"}}
```
{{< /endpoint >}}

## Products

{{< endpoint method="GET" path="/v1/products" summary="List products available for subscription." >}}
Query: `limit`, `cursor`, optional `status=available`. Response: `200`.
```json
{"data":[{"id":"prd_demo_team","name":"NovaCore Team","status":"available","billingInterval":"month"}],"pagination":{"nextCursor":null}}
```
{{< /endpoint >}}

{{< endpoint method="GET" path="/v1/products/{productId}" summary="Retrieve one product by ID." >}}
Response: `200`; unavailable or unknown ID returns `404`.
```json
{"data":{"id":"prd_demo_team","name":"NovaCore Team","description":"Shared customer operations workspace","status":"available","billingInterval":"month"}}
```
{{< /endpoint >}}

## Subscriptions

{{< endpoint method="GET" path="/v1/organizations/{organizationId}/subscriptions" summary="List subscriptions for an authorized organization." >}}
Query: `limit`, `cursor`, optional `status`. Response: `200`.
```json
{"data":[{"id":"sub_demo_204","productId":"prd_demo_team","status":"active","currentPeriodEnd":"2026-05-12T00:00:00Z"}],"pagination":{"nextCursor":null}}
```
{{< /endpoint >}}

{{< endpoint method="POST" path="/v1/organizations/{organizationId}/subscriptions" summary="Create a subscription for an available product." >}}
Required field: `productId`. Send an `Idempotency-Key`. Response: `201`.
```json
{"productId":"prd_demo_team"}
```
```json
{"data":{"id":"sub_demo_204","organizationId":"org_demo_01","productId":"prd_demo_team","status":"pending","createdAt":"2026-04-12T09:30:00Z"}}
```
{{< /endpoint >}}
