# checklist.md

## Purpose
This checklist breaks implementation into small, testable steps so the project stays aligned with the approved product direction.

## Global Working Rules
- Complete steps in order unless a dependency is clearly absent.
- Do not mark a step complete without the listed tests.
- If a step changes user-visible behavior, add or update E2E coverage.
- If a step changes schema or authorization, add or update integration coverage.
- Keep all "today" logic in `Asia/Seoul`.
- Treat GitHub repository sync as asynchronous and idempotent.

## Suggested Tooling Baseline
- Package manager: `pnpm`
- App: `Next.js` with TypeScript
- Styling: project choice, but keep it consistent
- Linting: `ESLint`
- Unit and integration testing: `Vitest`
- UI testing: `React Testing Library`
- E2E testing: `Playwright`

## Phase 0: Project Initialization

### Step 0.1 Create the app skeleton
- [ ] Initialize Next.js App Router project with TypeScript.
- [ ] Add basic project scripts for dev, build, lint, test, test:e2e.
- [ ] Add `.env.example`.
- [ ] Add base README with setup notes.
Tests:
- [ ] `pnpm lint` runs successfully.
- [ ] `pnpm test` runs with an initial smoke test.
- [ ] `pnpm build` succeeds.

### Step 0.2 Install and configure test infrastructure
- [ ] Configure Vitest.
- [ ] Configure React Testing Library.
- [ ] Configure Playwright.
- [ ] Add a sample unit test and a sample E2E test.
Tests:
- [ ] Unit smoke test passes.
- [ ] Component smoke test passes.
- [ ] E2E smoke test opens the home page successfully.

### Step 0.3 Establish app layout and shared utilities
- [ ] Create base layout, route groups, and shared UI primitives.
- [ ] Add environment validation.
- [ ] Add logging utility and error boundary strategy.
Tests:
- [ ] Shared layout renders in a component test.
- [ ] Environment validation fails clearly for missing required variables.

## Phase 1: Supabase Foundation

### Step 1.1 Connect Supabase Auth
- [ ] Configure Supabase client for browser and server usage.
- [ ] Add GitHub sign-in.
- [ ] Add authenticated session handling in Next.js.
Tests:
- [ ] Auth helper unit tests pass.
- [ ] Protected route integration test redirects anonymous users.
- [ ] E2E test verifies sign-in UI path up to provider redirect boundary or mocked callback.

### Step 1.2 Create base schema
- [ ] Add migrations for `profiles`, `studies`, and `study_members`.
- [ ] Add indexes and foreign keys.
- [ ] Seed a minimal local dataset for tests.
Tests:
- [ ] Migration applies cleanly on a fresh database.
- [ ] Integration test verifies study owner and member relationships.
- [ ] Integration test verifies invalid membership insert is rejected.

### Step 1.3 Add RLS policies for core tables
- [ ] Define read and write access for profiles.
- [ ] Define read and write access for studies.
- [ ] Define read and write access for study membership.
Tests:
- [ ] Anonymous user cannot read private study membership data.
- [ ] Member can read own study data.
- [ ] Non-member cannot update or delete another study.

## Phase 2: Study Onboarding

### Step 2.1 Build study creation flow
- [ ] Create study creation page and form.
- [ ] Generate `slug` and `invite_code`.
- [ ] Create owner membership row automatically.
Tests:
- [ ] Form validation unit tests pass.
- [ ] Integration test verifies study and owner membership creation in one transaction.
- [ ] E2E test creates a study and lands on the study home page.

### Step 2.2 Build study join flow
- [ ] Add join form using invite code or link.
- [ ] Prevent duplicate membership.
- [ ] Show correct membership state after join.
Tests:
- [ ] Invalid invite code test passes.
- [ ] Duplicate join integration test is rejected cleanly.
- [ ] E2E test joins an existing study.

### Step 2.3 Add member list page
- [ ] Show avatars, names, and roles.
- [ ] Respect private study visibility.
Tests:
- [ ] Component test renders member list states.
- [ ] Integration test blocks non-members from private study members page.
- [ ] E2E test verifies members page for a joined user.

## Phase 3: Repository Connection Model

### Step 3.1 Create repository connection schema
- [ ] Add migration for `repo_connections`.
- [ ] Distinguish `study_posts` and `project`.
- [ ] Store `installation_id`, `path_prefix`, sync metadata, and repo identity fields.
Tests:
- [ ] Migration test passes.
- [ ] Integration test enforces one active `study_posts` repo per user per study.
- [ ] Integration test allows multiple `project` repos per user per study.

### Step 3.2 Build repository connection UI
- [ ] Add UI to register repository URL and type.
- [ ] Add validation for GitHub URL format.
- [ ] Add path prefix input for study-post repositories.
Tests:
- [ ] URL parser and validator unit tests pass.
- [ ] Form component test covers validation states.
- [ ] E2E test adds a repository connection through the UI.

### Step 3.3 Add ownership and permission checks
- [ ] Ensure only the repository owner or authorized installer can link a repo.
- [ ] Prevent linking a repo to the wrong study context.
Tests:
- [ ] Integration test rejects unauthorized repository link attempts.
- [ ] Integration test rejects cross-study tampering.

## Phase 4: GitHub App Integration

### Step 4.1 Implement GitHub App configuration and token utilities
- [ ] Add GitHub App auth utilities.
- [ ] Add installation token fetch logic.
- [ ] Centralize GitHub API client creation.
Tests:
- [ ] Unit tests cover token caching and failure handling.
- [ ] Integration test verifies missing installation state is handled safely.

### Step 4.2 Build GitHub App install/connect flow
- [ ] Add "Connect GitHub repository" onboarding path.
- [ ] Store returned installation metadata.
- [ ] Show connection state to the user.
Tests:
- [ ] Component test covers connected and disconnected states.
- [ ] E2E test completes the connect flow with mocked GitHub responses.

### Step 4.3 Add webhook endpoint foundation
- [ ] Create webhook route.
- [ ] Verify webhook signatures.
- [ ] Log and reject invalid deliveries.
Tests:
- [ ] Unit tests verify signature logic.
- [ ] Integration test rejects invalid webhook signatures.
- [ ] Integration test accepts valid webhook payloads.

## Phase 5: Markdown Post Sync

### Step 5.1 Create post schema and parser pipeline
- [ ] Add migration for `posts`.
- [ ] Parse frontmatter and Markdown body.
- [ ] Sanitize generated HTML.
Tests:
- [ ] Parser unit tests cover valid frontmatter and missing frontmatter.
- [ ] Sanitizer test blocks unsafe HTML or script injection.
- [ ] Integration test stores parsed post rows correctly.

### Step 5.2 Implement initial full sync for study-post repositories
- [ ] Read only files inside the configured path prefix.
- [ ] Index only Markdown files.
- [ ] Upsert posts by stable repository identity and file path.
Tests:
- [ ] Unit test filters non-Markdown files.
- [ ] Integration test verifies only configured path content is stored.
- [ ] Integration test verifies deleted files are removed or archived correctly.

### Step 5.3 Implement incremental sync on push webhook
- [ ] Detect changed Markdown files.
- [ ] Sync only affected files when possible.
- [ ] Make repeated webhook deliveries idempotent.
Tests:
- [ ] Unit test maps changed paths correctly.
- [ ] Integration test verifies duplicate deliveries do not create duplicates.
- [ ] Integration test verifies unrelated file changes do not touch post data.

### Step 5.4 Build study feed UI
- [ ] Add feed page for a study.
- [ ] Show title, summary, author, tags, and update time.
- [ ] Add post detail page with rendered Markdown.
Tests:
- [ ] Component tests cover empty state and populated feed.
- [ ] E2E test shows synced posts in the feed.
- [ ] E2E test opens a post detail page and verifies rendered content.

## Phase 6: Project Repository Sharing

### Step 6.1 Create project schema
- [ ] Add migration for `projects`.
- [ ] Store title, summary, status, stack, demo URL, and archive metadata.
Tests:
- [ ] Migration test passes.
- [ ] Integration test verifies project ownership.
- [ ] Integration test verifies status constraints.

### Step 6.2 Build project registration and edit flow
- [ ] Create project add and edit UI.
- [ ] Link each project to a `project` repo connection.
- [ ] Limit active project count per user for MVP.
Tests:
- [ ] Form validation unit tests pass.
- [ ] Integration test enforces active project limit.
- [ ] E2E test registers a project and edits its status.

### Step 6.3 Build study project list UI
- [ ] Show member name, project name, repo link, status, and stack.
- [ ] Add empty and archived states.
Tests:
- [ ] Component tests cover active and archived states.
- [ ] E2E test verifies members can view the study project list.

## Phase 7: Commit Activity Tracking

### Step 7.1 Create commit activity schema
- [ ] Add migrations for `commit_events` and `daily_activity`.
- [ ] Store commit metadata and changed line counts.
Tests:
- [ ] Migration test passes.
- [ ] Integration test verifies commit uniqueness by repo and SHA.
- [ ] Integration test verifies daily rollup keying by `Asia/Seoul` date.

### Step 7.2 Sync commits from registered repositories
- [ ] Capture commits from push events for registered repositories only.
- [ ] Map commits to a study member where possible.
- [ ] Store additions, deletions, and total changed lines.
Tests:
- [ ] Unit test ignores commits from unregistered repositories.
- [ ] Integration test stores commit stats from webhook payload plus GitHub commit detail fetch.
- [ ] Integration test handles unmatched commit author safely.

### Step 7.3 Build today's activity UI
- [ ] Show who committed today.
- [ ] Show commit count and changed line summary.
- [ ] Clearly label sync freshness if data is delayed.
Tests:
- [ ] Component test covers no activity and active states.
- [ ] E2E test verifies today's activity panel for seeded member data.
- [ ] Timezone-focused test verifies midnight boundary in `Asia/Seoul`.

## Phase 8: Authorization Hardening

### Step 8.1 Protect private study routes and APIs
- [ ] Apply membership checks to all study reads.
- [ ] Apply owner or admin checks to management routes.
Tests:
- [ ] Integration test blocks non-members from feed and projects APIs.
- [ ] Integration test blocks members without admin role from management actions.
- [ ] E2E test verifies private study pages are inaccessible to outsiders.

### Step 8.2 Harden webhook and sync safety
- [ ] Reject webhooks for unknown installations.
- [ ] Reject repository events not linked to a study.
- [ ] Record sync failures without crashing the app.
Tests:
- [ ] Integration test rejects unknown installation deliveries.
- [ ] Integration test records sync failure state.
- [ ] Integration test confirms app recovery on next valid sync.

## Phase 9: Reliability and Observability

### Step 9.1 Add sync job tracking
- [ ] Add `sync_jobs` migration.
- [ ] Record trigger source, status, duration, and error message.
Tests:
- [ ] Migration test passes.
- [ ] Integration test verifies a webhook creates a sync job row.
- [ ] Integration test verifies failed sync stores error details.

### Step 9.2 Add manual repair sync
- [ ] Add user-triggered sync action for owned repo connections.
- [ ] Rate-limit manual sync requests.
Tests:
- [ ] Integration test prevents a non-owner from triggering sync.
- [ ] Integration test rate-limits repeated manual sync requests.
- [ ] E2E test triggers a manual sync and observes updated state.

### Step 9.3 Add scheduled repair sync
- [ ] Add a daily scheduled repair sync path compatible with the target deployment.
- [ ] Repair stale repositories or missed webhook deliveries.
Tests:
- [ ] Integration test selects only stale or flagged repository connections.
- [ ] Integration test skips healthy repositories.

## Phase 10: UX Quality and Release Readiness

### Step 10.1 Add loading, error, and empty states
- [ ] Cover feed, projects, members, and activity pages.
- [ ] Add user-facing sync error messages where needed.
Tests:
- [ ] Component tests cover loading and error states.
- [ ] E2E test verifies a recoverable sync error message is shown correctly.

### Step 10.2 Improve accessibility
- [ ] Add semantic headings, labels, and keyboard support.
- [ ] Verify focus management for modals or dialogs.
Tests:
- [ ] Component tests cover accessible labels.
- [ ] E2E accessibility smoke checks pass on key pages.

### Step 10.3 Final regression suite
- [ ] Run full lint, unit, integration, and E2E suite.
- [ ] Freeze MVP scope for first release.
- [ ] Update README and setup docs.
Tests:
- [ ] Full test suite passes.
- [ ] Manual smoke check confirms onboarding, feed, projects, and activity work end to end.

## Release Gate
Do not call the MVP complete until all items below are true.
- [ ] GitHub sign-in works
- [ ] Study creation and joining work
- [ ] One study-post repository can be connected per user per study
- [ ] Multiple project repositories can be connected per user per study
- [ ] Markdown posts sync and render safely
- [ ] Study members can view projects and today's activity
- [ ] Private study authorization is enforced
- [ ] Webhook-driven sync is stable
- [ ] E2E coverage exists for critical user flows
- [ ] Documentation matches shipped behavior

## Change Control
- If product scope changes, update `AGENTS.md` first.
- If implementation order or validation criteria change, update this file first.
- If a step is split further during development, preserve the test requirement for each new step.
