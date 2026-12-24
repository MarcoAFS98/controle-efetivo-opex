# Security Spec — Escala360 Team Cloud Sync (Phase 0 TDD)

## 1. Data Invariants
1. All writes require an authenticated, email-verified Firebase user (`request.auth != null && request.auth.token.email_verified == true`).
2. `/users/{userId}` and `/users/{userId}/workspaces/{workspaceId}` are strictly scoped to `request.auth.uid == userId`. No user can read, list, or mutate another user's profile or workspace list.
3. `/workspaces/{workspaceId}` can only be read (`get`) by verified members present in `/workspaces/{workspaceId}/members/$(request.auth.uid)`. `allow list` is disabled (`false`) to prevent enumeration.
4. Creating a `/workspaces/{workspaceId}` document requires atomic creation of the owner's `/workspaces/{workspaceId}/members/$(request.auth.uid)` (`existsAfter`), the `/invites/$(incoming().inviteCode)` lookup doc (`existsAfter`), and `/users/$(request.auth.uid)/workspaces/{workspaceId}` (`existsAfter`), with `ownerId == request.auth.uid` and `createdAt == request.time && updatedAt == request.time`.
5. Joining a `/workspaces/{workspaceId}` via `/workspaces/{workspaceId}/members/{memberId}` is only valid when `memberId == request.auth.uid`, `uid == request.auth.uid`, `role in ['supervisor', 'viewer']`, and `incoming().inviteCode` matches an existing `/invites/{inviteCode}` whose `workspaceId` equals `{workspaceId}` and whose `accessRole` matches `incoming().role` (defaulting legacy invites without `accessRole` to `'supervisor'`).
6. Reading `/workspaces/{workspaceId}/state/current` (`get`) requires membership (`owner`, `supervisor`, or `viewer`). Updating `/workspaces/{workspaceId}/state/current` requires `role in ['owner', 'supervisor']` (`isEditor`), strict key allowlisting, type/bounds validation (`people.size() <= 500`, `periods.size() <= 1000`, `he.size() <= 2000`, `holidays.size() <= 500`, `history.size() <= 500`, `unit.size() <= 60`), `updatedByUid == request.auth.uid`, and `updatedAt == request.time`.
7. Only the workspace owner (`ownerId == request.auth.uid`) can update another member's `role` between `'supervisor'` and `'viewer'` (`affectedKeys().hasOnly(['role'])`). Members cannot escalate their own role.
8. `/invites/{inviteCode}` cannot be listed (`allow list: if false`); single-doc `get` is only possible for verified users who know the exact code (`^[A-Z0-9]{6,12}$`).

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated read/write to `/workspaces/ws1/state/current` -> `PERMISSION_DENIED`.
2. Unverified email/password user (`email_verified: false`) attempting create/read/update on `/users/{uid}` or `/workspaces/ws1` -> `PERMISSION_DENIED`.
3. Cross-user read/list on `/users/victimUid` or `/users/victimUid/workspaces` -> `PERMISSION_DENIED`.
4. Blanket `list` query on `/workspaces` or `/invites` -> `PERMISSION_DENIED`.
5. Self-assigning `role: 'owner'` or `'supervisor'` when joining `/workspaces/ws1/members/attackerUid` with a read-only `viewer` invite -> `PERMISSION_DENIED`.
6. Viewer (`role: 'viewer'`) attempting `update` on `/workspaces/ws1/state/current` -> `PERMISSION_DENIED`.
7. Supervisor attempting `update` on their own `/workspaces/ws1/members/attackerUid` to escalate `role` -> `PERMISSION_DENIED`.
8. Shadow update injecting ghost field `isAdmin: true` into `/workspaces/ws1/state/current` -> `PERMISSION_DENIED`.
9. Identity spoofing writing `updatedByUid: 'otherUid'` in `/workspaces/ws1/state/current` -> `PERMISSION_DENIED`.
10. Client-forged timestamp (`updatedAt: '2026-01-01T00:00:00Z'`) instead of `request.time` -> `PERMISSION_DENIED`.
11. Overwriting immutable `ownerId` or `createdAt` during `/workspaces/ws1` update, or setting `viewerCode == inviteCode` -> `PERMISSION_DENIED`.
12. Non-member attempting `get` or `update` on `/workspaces/ws1/state/current` after revocation -> `PERMISSION_DENIED`.
