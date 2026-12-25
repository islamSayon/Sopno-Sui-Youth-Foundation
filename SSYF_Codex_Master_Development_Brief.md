# Sopno Sui Youth Foundation (SSYF)

# Complete Website Development Specification & Codex Master Instructions

**Document version:** 2.0\
**Purpose:** This document is the primary development brief for Codex.
Use it to plan, build, test, and document the complete SSYF website and
its Admin CMS.

------------------------------------------------------------------------

## 1. Instructions to Codex --- Read First

You are the lead full-stack engineer responsible for implementing this
project. Read this entire document before making architectural or code
changes.

### 1.1 Primary objective

Build a professional, modern, responsive, bilingual (Bangla and English)
website for **Sopno Sui Youth Foundation (স্বপ্ন ছুঁই ইয়ুথ ফাউন্ডেশন)**,
together with a secure Admin Dashboard/CMS. The website must allow
authorized foundation administrators to manage content without editing
source code.

This is not a static brochure website. Build a database-backed,
CMS-driven website.

### 1.2 Work autonomously, but do not make risky assumptions

-   Inspect the existing repository and its files before changing
    anything.
-   If the repository is empty, initialize the project in the current
    workspace.
-   Preserve useful existing work. Do not overwrite or delete files
    without a clear reason.
-   Use sensible, maintainable defaults for non-critical decisions.
-   If a required decision affects security, payment compliance,
    recurring cost, data loss, or deployment, stop and explain the
    options instead of silently guessing.
-   Do not claim a feature is complete unless it is implemented and
    tested.
-   Do not leave important functionality as a visual-only mockup.
-   Do not hardcode foundation-specific content that administrators
    should be able to edit.
-   Use clearly marked demo/placeholder content until the foundation
    supplies final content.
-   Never invent real names, addresses, phone numbers, bank accounts,
    payment credentials, project outcomes, statistics, testimonials, or
    official social URLs.
-   Keep secrets out of source code and Git history.
-   Work in small phases. After each phase, run relevant checks,
    summarize what changed, list what remains, and identify any decision
    needed from the owner.
-   Create and maintain `README.md`, `.env.example`, database
    migrations/schema, and setup instructions.
-   If a required external service cannot be configured without owner
    credentials, implement a safe configuration interface and document
    exactly what the owner must provide.

### 1.3 Required delivery approach

Implement in this order:

1.  Repository inspection and architecture proposal.
2.  Project initialization and design system.
3.  Public website pages and responsive navigation.
4.  Database schema, migrations, and storage structure.
5.  Authentication, roles, permissions, and security policies.
6.  Admin Dashboard and CMS modules.
7.  Contact form and message management.
8.  Donation information and payment integration architecture.
9.  Gallery/media management and social links/feed integration.
10. Bilingual content and theme preferences.
11. Testing, accessibility, security review, and documentation.
12. Deployment preparation and handover.

Do not skip architecture or security planning merely to produce a quick
visual result.

------------------------------------------------------------------------

## 2. Organization and Website Goals

-   **Organization:** Sopno Sui Youth Foundation
-   **Bangla name:** স্বপ্ন ছুঁই ইয়ুথ ফাউন্ডেশন
-   **Short name:** SSYF (use only where appropriate)
-   **Website purpose:** Introduce the foundation, communicate its
    mission and activities, present projects and impact, publish
    news/events, display media, receive contact messages, and provide
    donation information/payment options.
-   **Languages:** Bangla and English.
-   **Reference website for general inspiration:**
    https://voiceoftomorrowbd.com/#home
-   Use the reference only as inspiration for quality and presentation.
    Do not copy its code, assets, text, or exact layout.

### 2.1 Content strategy: editable after launch

The owner will provide and update many real details later. Therefore:

-   Build all suitable content areas to be editable from the Admin
    Dashboard.
-   Store editable text, images, links, contact details, team profiles,
    project details, news, gallery items, donation instructions, and
    impact counters in the database or managed storage.
-   Use clearly labelled sample content only where needed to demonstrate
    the design.
-   Mark demo data as demo content in seed files or admin UI.
-   Provide empty states when no real content exists.
-   Do not make the site depend on sample content being present.
-   Include a setup checklist showing where the owner can replace demo
    content.

The following information may be supplied later and must not block
initial development: - Official address and contact details - Mission,
vision, history, and organization description - Team/member names,
photos, designations, and biographies - Project/activity details and
impact statistics - News and event content - Gallery photos and videos -
Donation account information and payment provider credentials - Official
social media URLs and Meta API credentials - Official logo source file
and brand asset variants

------------------------------------------------------------------------

## 3. Brand, Visual Design, and User Experience

### 3.1 Design direction

Create a premium, credible, contemporary non-profit/NGO website. It
should feel trustworthy, human-centred, clear, and professional rather
than like a generic template.

-   Primary brand direction: blue.
-   Accent direction: red.
-   The supplied official logo is the source of truth. When the actual
    logo file is available, sample its colors and define CSS
    variables/design tokens from those colors. Do not assume exact hex
    values before inspecting the asset.
-   Use a clean type scale, generous spacing, strong visual hierarchy,
    restrained motion, and consistent components.
-   Use high-quality image placeholders only when real assets are not
    available. Do not imply placeholder images are actual foundation
    activities.
-   Avoid excessive homepage sections and unnecessary visual clutter.
-   Do not invent an official tagline. If a tagline placeholder is
    shown, make it editable and clearly marked as sample text.

### 3.2 Responsive behavior

Support: - Desktop - Tablet - Mobile

Test common viewport widths. Navigation, forms, tables, cards, gallery,
dashboard sidebar, and dialogs must remain usable on small screens.

### 3.3 Header and navigation

-   Place the official logo on the left with the organization name
    beside it where space allows.
-   Clicking the logo returns to the homepage.
-   Desktop navigation should be clear and conventional.
-   Mobile navigation should use an accessible menu control.
-   Include language and theme controls without overcrowding the header.
-   Ensure keyboard navigation and visible focus states.

### 3.4 Theme modes

Implement: - Light - Dark - System Default (follows device preference)

Requirements: - Apply consistently across public pages and Admin
Dashboard. - Avoid a full page reload when changing theme. - Persist the
user's choice where feasible. - System Default must respond to the
operating system preference. - Prevent unreadable text, low contrast, or
broken images in either theme.

### 3.5 Accessibility and usability

-   Use semantic HTML and accessible labels.
-   Ensure keyboard access to menus, forms, dialogs, and controls.
-   Provide appropriate alt text for meaningful images.
-   Use sufficient color contrast.
-   Display clear validation, loading, success, and error states.
-   Respect reduced-motion preferences.
-   Avoid relying on color alone to communicate status.

------------------------------------------------------------------------

## 4. Sitemap and Public Website Pages

Use a hybrid structure: a focused homepage plus separate detail/list
pages.

Suggested main navigation:

**Home \| About Us \| Activities \| Projects \| News & Events \| Gallery
\| Donate \| Contact Us**

Additional page: - Our Team (may be nested under About Us or shown as a
separate navigation item if the design requires it).

### 4.1 Home

Keep the homepage focused. Suggested content: 1. Hero section with
editable headline, supporting text, image/video background if
appropriate, and clear calls to action. 2. Short foundation
introduction. 3. Selected activities or featured projects. 4. Impact
counters (only display verified/admin-entered figures). 5. Latest
news/events. 6. A small selected gallery preview. 7. Donation call to
action. 8. Contact/footer area with editable social links.

Do not add every possible module to the homepage. Use a limited number
of meaningful sections and link to detail pages.

### 4.2 About Us

Editable sections: - Organization overview - History/background -
Mission - Vision - Values/objectives (optional) - Other configurable
content blocks if useful

### 4.3 Our Team

Display: - Member photo - Name - Designation - Short biography -
Optional social links

All member details must be editable in Admin.

### 4.4 Activities

-   Activity listing page.
-   Activity detail page where useful.
-   Category/filter support if appropriate.
-   Each activity can have title, description, date, location
    (optional), cover image, gallery/media, and publication status.

### 4.5 Projects

-   Project listing page.
-   Individual project detail page.
-   Project fields should support title, summary, full description,
    category, location, dates, cover image, gallery, status, and
    optional impact metrics.
-   Do not fabricate project results or beneficiary numbers.

### 4.6 News & Events

-   News/events listing page.
-   Individual detail pages.
-   Support Draft, Scheduled, and Published states.
-   Support publication date, cover image, category/type, title,
    summary, and body.
-   Homepage can show a small selection of the latest published items.

### 4.7 Gallery

-   Support photos and videos.
-   Organize items by categories/albums.
-   Include title/caption, media type, media file or approved video URL,
    category, alt text where relevant, sort order, and publication
    status.
-   Use pagination or progressive loading for large collections.
-   Validate media files and enforce size/type limits.
-   Do not allow arbitrary executable uploads.

### 4.8 Donation

Provide: 1. Editable manual donation instructions (for example, verified
bKash, Nagad, Rocket, or bank details when supplied). 2. A payment
gateway integration area designed for supported online payment methods.
3. Clear donation instructions, terms, and confirmation messaging.

Important: - Do not claim every payment method is available until a
payment provider confirms merchant eligibility and supports it. -
Payment methods depend on provider availability, merchant onboarding,
KYC/approval, fees, API/webhook support, and settlement rules. - Do not
store card numbers, CVV, PINs, OTPs, or payment passwords. - Never mark
a donation as successful based only on a browser redirect or client-side
status. - Verify payment status server-side using the provider's
verified API/webhook. - Prevent duplicate processing and maintain an
auditable transaction record. - Keep all provider secrets server-side. -
If no provider credentials are available, implement the donation
information CMS and a clearly disabled/unconfigured gateway state. Do
not simulate real payment success.

### 4.9 Contact Us

Public contact form fields: - Full Name (required) - Mobile Number
(required) - Email (optional) - Subject (required) - Message (required)

Requirements: - Validate inputs on both client and server. - Store
submissions securely. - Show a clear success/failure message. - Apply
rate limiting and spam protections. - Admin can view and manage
messages. - Message states: Unread/Read and Pending/In Progress/Resolved
(or an equivalent clear workflow). - Admin can archive/delete messages
according to permissions. - Reply management may be added only if a
real, configured, secure email channel is available. Do not show a fake
"reply sent" status.

### 4.10 Footer

Include editable: - Organization name and short description -
Address/contact details - Social media links - Quick links - Donation
link - Copyright text

------------------------------------------------------------------------

## 5. Admin Dashboard and CMS

Create a separate protected Admin area. Public visitors must not need an
account.

### 5.1 Dashboard overview

Show useful summaries such as: - Published projects/activities - Draft
or scheduled content - Recent contact messages - Recent admin activity -
Donation transaction summary only when real verified transaction data
exists

Do not display fabricated analytics.

### 5.2 Required CMS modules

The Admin Dashboard must support authorized users to manage:

1.  Website/page content and editable content sections
2.  Projects --- create, view, edit, publish/unpublish, delete
3.  Activities --- create, view, edit, publish/unpublish, delete
4.  Team members --- create, edit, reorder, publish/unpublish, delete
5.  News & Events --- create, edit, schedule, publish/unpublish, delete
6.  Gallery --- upload/manage photos and videos, categories/albums,
    captions, ordering, delete
7.  Donation information --- edit manual donation instructions and
    payment availability/configuration
8.  Donation records --- view verified transactions and statuses where a
    gateway is configured
9.  Contact messages --- view, search/filter, mark read/unread, change
    status, archive/delete
10. Social media settings --- manage platform links and supported feed
    configuration
11. Language/content settings --- manage Bangla and English content
12. Theme preferences --- Light/Dark/System Default for each admin/user
    where applicable
13. Admin users and permissions --- create/manage sub-admins and
    permissions
14. Activity logs --- review important administrative actions
15. Backup/export and recovery guidance, subject to the selected
    infrastructure and safe implementation

### 5.3 Main Admin and Sub Admin permissions

Implement role-based access control with granular permissions.

-   **Main Admin:** full administrative control, including managing
    sub-admin accounts and assigning/revoking permissions.
-   **Sub Admin:** access only to the modules and actions explicitly
    granted by Main Admin.

Examples: - News only - Gallery only - Projects + Activities - Contact
Messages only - Read-only access to a selected module - Create/edit but
cannot publish or delete

Permission design must distinguish actions where appropriate: -
View/read - Create - Edit/update - Publish/schedule - Delete/archive -
Manage settings - Manage users/permissions

Requirements: - Main Admin can select which modules and actions each Sub
Admin can access. - A user may receive multiple permissions. - Deny by
default. - Enforce authorization on the server for every protected
action and data query. - Hiding a menu item or button in the frontend is
not sufficient security. - Prevent a Sub Admin from granting themselves
additional permissions. - Protect against privilege escalation and
insecure direct object references. - Record important permission changes
in the activity log. - Define and document how the initial Main Admin
account is securely created. Do not ship a public default password.

### 5.4 Content publishing workflow

Support: - Draft - Scheduled (only if reliable scheduling infrastructure
is configured) - Published - Unpublished/Archived as appropriate

If scheduling cannot run reliably in the selected hosting environment,
explain the limitation and implement a safe alternative rather than
pretending scheduled publishing works.

------------------------------------------------------------------------

## 6. Database and Content Architecture

Use a normalized, maintainable relational database. Prefer PostgreSQL
through Supabase unless repository constraints or a documented technical
reason require another choice.

Potential entities/tables (final schema should be refined before
implementation):

-   `profiles` or admin user profile table
-   `roles` (if needed)
-   `permissions`
-   `user_permissions` or role-permission mapping
-   `pages`
-   `content_sections` or structured page content
-   `projects`
-   `activities`
-   `team_members`
-   `news_events`
-   `gallery_categories`
-   `gallery_items`
-   `donation_settings`
-   `donation_transactions`
-   `contact_messages`
-   `social_links`
-   `site_settings`
-   `activity_logs`

Design considerations: - Use stable IDs and timestamps (`created_at`,
`updated_at`). - Add publication status and ordering fields where
appropriate. - Support Bangla and English content cleanly. Choose either
explicit language columns/JSON structure or normalized translation
tables; document the choice and ensure every CMS module can manage both
languages. - Add indexes for common filters and relationships. - Use
foreign keys and appropriate delete behavior. - Do not store uploaded
binary media in ordinary database rows; use object storage and store
metadata/paths in the database. - Do not store secrets or payment
credentials in public-readable tables. - Avoid storing unnecessary
personal data. - Provide database migrations and safe seed/demo data. -
Provide a clear ERD or schema documentation.

### 6.1 Supabase-specific requirements (if Supabase is selected)

-   Enable Row Level Security (RLS) on every table exposed through
    client-accessible APIs.
-   Write explicit policies for every table and operation.
-   Do not rely only on frontend checks.
-   Use least-privilege access.
-   Keep the Supabase service-role key and all secret keys server-side
    only.
-   Never expose secrets through `NEXT_PUBLIC_` environment variables.
-   Verify authorization in server-side handlers/actions before reading
    or mutating protected data.
-   Test both allowed and denied access cases.
-   Storage buckets must have appropriate policies and upload
    constraints.
-   Document how to apply migrations and configure policies.

------------------------------------------------------------------------

## 7. Technology Direction

Preferred initial stack:

-   **Frontend:** Next.js (App Router), TypeScript
-   **Styling:** Tailwind CSS with reusable design tokens/components
-   **Backend:** Next.js server-side route handlers/server actions or a
    clearly justified server-side architecture
-   **Database:** Supabase PostgreSQL
-   **Authentication:** Supabase Auth or another justified secure option
-   **Authorization:** Server-side permission checks plus database RLS
    where applicable
-   **Media storage:** Supabase Storage or a justified compatible
    object-storage service
-   **Version control:** Git and GitHub
-   **Development environment:** VS Code

The user has considered Python but has not finalized a separate Python
backend. Do not add a separate Python service unless there is a clear
requirement and the owner approves the added complexity.

### 7.1 Cost constraint

The owner prefers a zero-cost development workflow and accepts free-tier
limitations. Design to minimize recurring costs, but be honest:

-   A free tier is not a guarantee of permanently free production
    hosting.
-   Custom domains, hosting usage, database/storage usage, email
    delivery, backups, payment gateway fees, and provider onboarding may
    incur costs.
-   Do not sign up for paid services, upgrade plans, purchase domains,
    or incur charges.
-   Do not configure a paid dependency without explaining the cost and
    getting approval.
-   Prefer local development and free tiers where suitable.
-   Document limits, likely costs, and what will stop working if a free
    tier is exceeded or paused.
-   Keep deployment provider selection open until current terms and the
    owner's requirements are checked.

------------------------------------------------------------------------

## 8. Security Requirements --- Mandatory

Security is a core requirement, not a later enhancement.

Implement and document:

1.  HTTPS in production.
2.  Strong password policy and secure authentication.
3.  MFA/2FA for administrators where supported.
4.  Secure session handling, expiration, logout, and session revocation
    where supported.
5.  Server-side authorization for every protected operation.
6.  Deny-by-default granular permissions.
7.  Database RLS policies on all applicable exposed tables.
8.  Server-only secret/service-role keys.
9.  Login and public-form rate limiting.
10. Input validation and output encoding.
11. Protection against SQL injection through safe
    parameterized/query-builder patterns.
12. XSS protection.
13. CSRF protections where relevant to the chosen authentication/session
    architecture.
14. Secure file upload checks: allowed MIME types, extension/content
    consistency, size limits, safe filenames, and rejection of
    executable or dangerous content.
15. Payment webhook signature verification and server-side transaction
    validation.
16. Protection against duplicate payment processing/replay where
    applicable.
17. Least-privilege database and storage access.
18. Secure error handling that does not expose secrets or stack traces
    to visitors.
19. Audit/activity logs for important admin actions.
20. Backup and tested recovery procedure.
21. Environment variables and secrets excluded from Git.
22. Dependency updates and basic vulnerability review.

Never log passwords, access tokens, service-role keys, payment secrets,
CVV, PIN, OTP, or unnecessary sensitive personal information.

------------------------------------------------------------------------

## 9. Social Media Integration

-   Provide editable links for supported social platforms (for example
    Facebook, YouTube, Instagram).
-   User wants a recent Facebook Page posts/feed preview on the homepage
    if technically and legally feasible.
-   A live Facebook feed depends on Meta API access, app configuration,
    permissions, token management, and current platform policies.
-   Do not scrape Facebook pages or bypass access controls.
-   If official API integration is unavailable, provide a graceful
    fallback: manually managed featured social updates in Admin and a
    link to the official Facebook Page.
-   Keep social integration configurable and do not block the rest of
    the website if the feed fails.

------------------------------------------------------------------------

## 10. Media and File Upload Rules

-   Store media in managed object storage, not as arbitrary local server
    files in production.
-   Validate file size, MIME type, extension, and actual file content
    where feasible.
-   Generate safe unique filenames.
-   Restrict upload permissions to authorized roles.
-   Prevent public access to private/unpublished media unless
    intentionally configured.
-   Define image optimization and thumbnail strategy.
-   Support common safe image formats and approved video formats/URLs.
-   Document storage quotas and free-tier limits.
-   Provide useful upload progress and error messages.

------------------------------------------------------------------------

## 11. SEO, Performance, and Quality

Implement: - Page titles and meta descriptions editable where
appropriate. - Open Graph/social sharing metadata. - Canonical URLs
where appropriate. - XML sitemap and robots configuration. - Semantic
headings and structured page content. - Optimized responsive images. -
Lazy loading for below-the-fold media. - Sensible caching and
pagination. - Good Core Web Vitals practices. - Custom not-found and
error states. - Clean, readable URLs for projects, news, and other
detail pages. - No unnecessary site-wide search in the initial version.

Do not sacrifice security or correctness for superficial performance
scores.

------------------------------------------------------------------------

## 12. Testing and Acceptance Criteria

Do not declare the project complete until the following are tested.

### 12.1 Public website

-   All public routes load.
-   Navigation works on desktop and mobile.
-   Bangla and English content switch correctly.
-   Light, Dark, and System themes work.
-   Empty states work when content is absent.
-   No invented organization facts appear as real facts.
-   Contact form validates and stores submissions.
-   Gallery displays supported media safely.
-   Project/news detail pages handle missing or unpublished content
    correctly.

### 12.2 Admin CMS

-   Unauthenticated visitors cannot access protected Admin routes or
    data.
-   Main Admin can manage all modules.
-   Main Admin can create Sub Admins and assign multiple granular
    permissions.
-   Sub Admin can only perform granted actions.
-   Direct API/server requests cannot bypass permissions.
-   Create, edit, publish, unpublish, archive, and delete flows work as
    authorized.
-   Bangla and English content can be managed.
-   Upload validation and storage policies work.
-   Activity logs capture important changes.
-   Admin forms show clear validation and error messages.

### 12.3 Donation

-   Manual donation information is editable.
-   Gateway remains clearly unconfigured until valid credentials and
    provider approval exist.
-   No fake successful payments.
-   Webhook/API verification is server-side.
-   Duplicate event/payment processing is prevented.
-   Secrets are not exposed to browser code or logs.

### 12.4 Security

-   RLS policies are tested for allowed and denied access.
-   Permission escalation tests are performed.
-   Rate limits are tested.
-   Upload restrictions are tested.
-   Secrets are absent from repository history and client bundles.
-   Error messages do not leak internal details.

### 12.5 Engineering checks

Run and report: - TypeScript type check - Lint - Unit/integration tests
where implemented - Production build - Database migration validation -
Basic responsive/accessibility checks

If a check cannot be run, say why. Do not report a passing result that
was not actually observed.

------------------------------------------------------------------------

## 13. Required Project Files and Documentation

Create/maintain, as appropriate:

-   `README.md` --- project overview, prerequisites, setup, run, test,
    build, deploy
-   `.env.example` --- variable names and safe placeholders only
-   `.gitignore` --- exclude secrets, dependencies, build artifacts,
    local files
-   Database migrations/schema
-   Seed/demo data scripts
-   `docs/ARCHITECTURE.md`
-   `docs/DATABASE.md` and/or ERD
-   `docs/SECURITY.md`
-   `docs/ADMIN_GUIDE.md` --- how to manage content and sub-admin
    permissions
-   `docs/DEPLOYMENT.md`
-   `docs/OWNER_CONTENT_CHECKLIST.md` --- real content/assets the
    foundation must supply later
-   `docs/TESTING.md`

Never place actual secret values in documentation.

------------------------------------------------------------------------

## 14. Initial Admin Account and Handover

-   Do not create a publicly known default admin username/password.
-   Provide a secure bootstrap process for the first Main Admin.
-   Explain how the owner securely creates or receives the initial
    account.
-   Require password change and MFA setup where supported.
-   Explain how to create Sub Admins and assign/revoke permissions.
-   Explain how to update every content type through the CMS.
-   Explain backup/export and recovery steps.
-   Document which services/accounts the foundation should own.
-   Prefer client/foundation ownership of production domain, hosting,
    database, payment gateway, and social accounts, with developer
    access granted as needed.
-   Do not purchase or register anything without explicit approval.

------------------------------------------------------------------------

## 15. Out of Scope for Initial Release

Do not add these unless the owner explicitly approves later:

-   Public visitor login/registration
-   Volunteer application/registration workflow
-   Site-wide search
-   Advanced analytics/reporting
-   Newsletter system
-   Chatbot
-   PWA/mobile app
-   Complex social automation
-   Advanced PDF report generation

The contact form is in scope. Donation information and a properly
verified payment integration architecture are in scope, subject to
provider availability and approval.

------------------------------------------------------------------------

## 16. Owner Content Checklist --- Can Be Completed Later

The site must be developed so these details can be added/edited from
Admin later:

-   [ ] Official logo and alternate logo assets
-   [ ] Official Bangla and English organization descriptions
-   [ ] Mission and vision
-   [ ] History/background
-   [ ] Official address, phone, and email
-   [ ] Team member details and photos
-   [ ] Project/activity details and real images
-   [ ] Verified impact statistics
-   [ ] News and events
-   [ ] Gallery photos/videos and categories
-   [ ] Donation account details
-   [ ] Payment gateway merchant credentials and approvals
-   [ ] Social media links
-   [ ] Meta API configuration if a live Facebook feed is approved

Use demo data until the owner supplies verified information. The owner
should not need to edit source code for routine content updates.

------------------------------------------------------------------------

## 17. Final Instructions: How Codex Should Start

**Start by inspecting the workspace and producing a short implementation
plan. Then begin Phase 1.**

Before major implementation, report: 1. What files/repository already
exist. 2. Proposed architecture and why it fits this project. 3.
Proposed database entities and relationships. 4. Authentication and
permission strategy. 5. Which requirements can be implemented without
external credentials. 6. Which integrations require owner credentials,
provider approval, or may incur costs. 7. Any material decisions that
require owner approval.

Then implement in small, working increments. At the end of each phase: -
Summarize files/features created or changed. - Report commands/tests
actually run and their results. - List known limitations and unresolved
decisions. - State the exact next phase.

**Do not stop after generating a static homepage. The target is a
working, database-backed, bilingual foundation website with a secure,
permission-controlled Admin CMS.**

**Do not invent real organization data or payment credentials. Use
editable placeholders and let the owner populate them later.**
