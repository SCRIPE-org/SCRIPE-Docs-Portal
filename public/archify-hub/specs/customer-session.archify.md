# How does SCRIPE restore a customer session? {#customer-session}

A customer session reads its own profile from `/api/v1/customer-accounts/current`. The API checks the signed account type and tenant before returning the profile.

- A customer sign-in cannot inherit permissions from a previous admin session.[](source:client)
- The server rejects a missing or conflicting account type.[](source:policy)
- A tenant mismatch or inactive account prevents profile restoration.[](source:query)

@answer scope="Customer Account · Web SSO and MFA · Integration candidate"
@meta locale=en
@source client title="Web authentication repository" url=https://github.com/SCRIPE-org/SCRIPE-Frontend/blob/420ce9f3c50e6a090edbc5526bfe86be244f9557/src/modules/shared/auth/core/data/repositories/AuthRepository.ts
@source policy title="Customer authorization policy" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/b223c70f142766ae0f58db785937eca4fed40f17/src/Core/Core.Application/Authorization/DynamicPermissionPolicyProvider.cs
@source query title="Current account query" url=https://github.com/SCRIPE-org/SCRIPE-Backend/blob/b223c70f142766ae0f58db785937eca4fed40f17/src/Modules/Identity/Identity.Application/Queries/CustomerAccount/GetCurrentCustomerAccountQueryHandler.cs

## When does the web app accept a session? {#handoff}

@sequence id=profile-flow title="Successful customer handoff"
| actor callback | Sign-in | frontend |
| actor client | Web repository | frontend |
| actor api | Customer API | backend |
| actor identity | Identity | backend |
| callback | client | Customer type and token |
| client | api | Request current profile |
| api | identity | Check account and tenant |
| identity | api | Active account | return |
| api | client | Profile and encrypted tenant ID | return |
| client | callback | Accept profile without admin grants | emphasis |

## Which route owns each session? {#routing}

| Operation | Customer account | Operational admin |
| --- | --- | --- |
| Profile | `/customer-accounts/current` | `/auth/admin/principal` |
| Refresh | `/auth/customer-account/refresh` | `/auth/admin/refresh` |
| Logout | `/auth/customer-account/logout` | `/auth/admin/logout` |

All paths use the `/api/v1` prefix. A failed customer lookup must never fall back to an admin profile.

## What should an integration test prove? {#checks}

| Scenario | Expected result |
| --- | --- |
| Customer signs in after an admin | Only the customer profile appears. The role and permission lists are empty. |
| Customer switches to a different tenant context | The server denies profile access. |
| A stale SAML code carries the old account type | The server rejects the handoff and removes the code. |
| A session refresh rotates the token | Sign-out revokes the latest refresh token. |
