---
title: Space versions
---

Each sync that changes a space builds the next version (`v1`, `v2`, ...) and switches to it only when every connector of the space succeeded. Readers never see a half-built version.

## How it works

- A version starts as a copy-on-write copy of the active one, on the sync's first write. It shares every unchanged chunk, vector and grant, so only changed documents take new space.
- A sync that changes nothing creates no version. A sync with a failed connector discards its build.
- Pushes (`ingest`, NATS) and deletions change the active version in place, and wait for any running sync of the space.
- Other replicas pick up a rollback within about five seconds.
- Memories are not versioned.
- Storage holds one copy of each distinct chunk, plus one small membership row per chunk per version.

## Configure

```yaml
versions:
  keep: 5   # versions kept per space, plus labelled snapshots; 0 turns versioning off
```

Pruning keeps `keep` versions per space plus every labelled one.

## Console

Open the space in the console and choose the **Versions** tab. It lists the versions with the one being served, and lets you take a labelled snapshot, roll back to an earlier version and resume syncing.

## Admin API

```bash
H="Authorization: Bearer $ADMIN_TOKEN"
curl -s localhost:8080/cx/v1/admin/spaces/engineering/versions -H "$H"
curl -s -X POST "localhost:8080/cx/v1/admin/spaces/engineering/snapshot?label=before-migration" -H "$H"
curl -s -X POST "localhost:8080/cx/v1/admin/spaces/engineering/rollback?to=v3" -H "$H"
curl -s -X POST localhost:8080/cx/v1/admin/spaces/engineering/resume -H "$H"
```

## Rollback, pinning and snapshots

- **Rollback** serves an earlier version at once and *pins* the space. Syncs skip it until `resume`, then build on the version being served.
- **Snapshot** freezes the current content as a labelled version that is never pruned. Work continues on a copy. The label defaults to `snapshot`.

## Recover from a bad update

1. Open the space's **Versions** tab in the console, or `GET /cx/v1/admin/spaces/engineering/versions`.
2. Roll back to the last good version. Agents get the earlier content at once.
3. Fix the source.
4. Resume syncing from the same tab, or `POST /cx/v1/admin/spaces/engineering/resume`.

Before a planned migration, take a snapshot.
