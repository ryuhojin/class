# AGENTS.md

## Purpose
This repository is for a GitHub-linked study platform.

The product goal is to let study members:
- sign in with GitHub
- register one GitHub repository for study posts
- register multiple GitHub repositories for active projects
- share Markdown posts from a fixed repository path
- see which members committed today
- see commit count and changed line statistics for registered repositories

This file exists to keep all future implementation aligned with the agreed direction.

## Product Boundaries

### In Scope for MVP
- GitHub login through Supabase Auth
- Study creation and joining
- Study member management
- One study-post repository per user
- Multiple active project repositories per user
- Markdown post sync from a fixed path such as `/posts`
- Study feed built from synced Markdown posts
- Project list per study
- Today activity per member in Asia/Seoul time
- Commit count and changed line statistics for registered repositories only
- Public repositories only

### Out of Scope for MVP
- Full GitHub account scanning
- Private repository support
- GitHub Discussions, Issues, or PRs as study content
- Real-time collaboration inside this app
- Ranking members by productivity
- Any metric based on all GitHub activity across a user's account

## Core Rules
- Never treat GitHub as the app database.
- GitHub is the source of truth for repository content and repository activity.
- Supabase Postgres is the source of truth for app state, membership, indexing, and cached activity.
- Only repositories explicitly registered by the user may be synced.
- Only Markdown files inside the configured path prefix may be treated as study posts.
- UI pages must read from the app database, not from live GitHub API calls during page render.
- "Today" must always be calculated in `Asia/Seoul`.
- Commit and line statistics are activity indicators, not quality indicators.
- Project repositories and study-post repositories are separate concepts and must remain separate in code and schema.
- Prefer narrow, explicit rules over flexible but ambiguous behavior.

## Locked Technical Direction
- Frontend and server: `Next.js` with App Router and TypeScript
- Auth: `Supabase Auth` with GitHub sign-in
- Database: `Supabase Postgres`
- Authorization: `Supabase RLS`
- GitHub repository integration: `GitHub App`
- Sync trigger: `GitHub webhook` first, scheduled repair sync second
- Deployment target: `Vercel`
- Unit and integration tests: `Vitest`
- Component tests: `React Testing Library`
- End-to-end tests: `Playwright`

Do not replace these choices casually. If a change is required, update this file and `checklist.md` first.

## Architecture Principles

### Authentication
- Use Supabase Auth for user authentication.
- Use GitHub OAuth only through Supabase Auth for sign-in.
- Do not use raw GitHub OAuth as the app's primary auth system.

### Repository Access
- Use a GitHub App for repository read access and webhook delivery.
- The app must request the minimum permissions needed for the current MVP.
- A user must explicitly connect or install access for each repository the platform will read.

### Data Model
- Keep app entities normalized.
- Separate profile, study, membership, repository connection, post, project, commit event, and daily activity data.
- Cache remote GitHub data in app tables so the UI stays fast and stable.

### Sync
- Webhooks drive normal sync.
- Scheduled repair sync exists only to catch missed events or stale state.
- Sync jobs must be idempotent.
- Every sync must be traceable through logs or job tables.

### Rendering
- Parse Markdown on the server.
- Sanitize rendered HTML.
- Handle relative image paths intentionally.

## Directory Intent
Use this structure once implementation starts:

```text
app/
components/
features/
lib/
lib/github/
lib/supabase/
lib/markdown/
app/api/
supabase/migrations/
supabase/seed/
tests/unit/
tests/integration/
tests/e2e/
docs/
```

Keep GitHub integration code isolated from UI code. Keep database access isolated from route handlers where practical.

## Delivery Workflow
- Read `AGENTS.md` and `checklist.md` before making changes.
- Choose the smallest next unchecked step from `checklist.md`.
- Implement one step at a time.
- Add or update tests in the same step.
- Run the relevant tests before marking a step complete.
- Update `checklist.md` progress after each completed step.
- If scope needs to change, update both documents first and explain why.

## Definition of Done
A step is not complete unless all of the following are true:
- implementation exists
- failure cases were considered
- tests for that step were added
- relevant tests pass locally
- the feature respects product boundaries in this file
- the change does not bypass auth or RLS requirements

## Testing Policy
- Every feature step must include at least one automated test.
- UI features must include component tests.
- User-critical flows must include Playwright E2E coverage.
- Database policy or permission changes must include integration coverage.
- Webhook and sync logic must include idempotency tests.
- Time-based features must include tests pinned to `Asia/Seoul`.
- Avoid shipping features that are only manually verified.

## E2E Minimum Coverage
The following flows must eventually be covered by Playwright:
- sign in
- create or join a study
- connect a study-post repository
- sync and display Markdown posts
- register a project repository
- display project lists for study members
- show today's active members
- block unauthorized access to private study data

## Non-Negotiable Safety Checks
- Do not silently expand repository scope beyond registered repositories.
- Do not expose private study data to non-members.
- Do not show stale GitHub data as if it were real-time without labeling sync state.
- Do not count commits from repositories not linked to the current study context.
- Do not merge Markdown rendering without sanitization coverage.

## Documentation Rules
- When a new feature changes product behavior, update `checklist.md`.
- When a new architectural decision changes long-term direction, update `AGENTS.md`.
- Keep documentation concrete and operational, not aspirational.
