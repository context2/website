<!-- The 0.15.0 notes, shown until the gateway changelog that sync reads has its own 0.15.0 section. -->

## [0.15.0] - 2026-12-24

### Added

- Skills registry: an organization publishes skills (a folder with a `SKILL.md`) once, and its agents load them over the MCP connection they already use. A skill is a set of immutable numbered versions with a digest; `latest` is the newest served one, and a rollback pins an older one until the next publish.
- Publish from the console as text, a folder, a zip or a GitHub or GitLab folder (up to 50 skills a call). The header is checked against the Agent Skills format, files and archives are checked before anything is stored, and the same content publishes nothing new.
- MCP tools `list_skills`, `search_skills`, `get_skill`, `read_skill_file` and `sync_skills`, `skill://` resources, the `use_skill` prompt, and one zip with a lock file at `/cx/v1/skills/bundle`. `cx skills sync <folder>` mirrors your skills into a local skills folder and rewrites only what changed.
- Access follows the space grants: Everyone, groups, people and agents (a hosted organization names only its own). Reading needs a grant, publishing needs the developer or admin role plus a write grant, and deleting, restoring and purging are for admins. Another organization never sees a skill.
- Every load is audited, and the console shows which agents loaded which skill and how often. Live updates carry a `skills` topic.
- Plans: Skills are on the Standard and Ultimate plans, with limits on how many skills and how many bytes an organization holds. Basic answers `Skills are on the Standard plan and above.` Open source and self-hosted gateways have no plan and no limits. The settings are under `skills` in `values.yaml`.
- Deleting an organization from the control plane removes its skills.

