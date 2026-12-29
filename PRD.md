# PRD: Event Leftover Connector (working title)

Version 1.0 (MVP) | 29 December 2026

## 1. Overview

**Problem.** College fests, weddings, seminars and hostel events throw away fresh food because organizers don't know whom to call before it spoils.

**Solution.** A web app where a donor posts surplus food in about 30 seconds, verified NGOs and volunteers nearby claim it, and a 4-digit OTP confirms the handover.

**Goals**

- Post a listing in 30 seconds or less.
- Show new listings to nearby NGOs within 5 seconds.
- Allow only one active claim per listing.
- Never show expired food as claimable.

**Success metrics:** share of listings claimed, share of claims collected, median time from post to claim, reports per 100 pickups.

**Out of scope for MVP:** payments, in-app chat, native mobile apps, delivery routing, SMS or push notifications, multiple languages.

## 2. Users

| Role  | Who                                    | Can do                                                    |
| ----- | -------------------------------------- | --------------------------------------------------------- |
| Donor | Caterer, host, event organizer, hostel | Post, edit or cancel listings; verify OTP                 |
| NGO   | Verified NGO or volunteer team         | Browse, claim, collect, report                            |
| Admin | Project team                           | Approve NGOs, review reports, suspend or restore accounts |

## 3. Main flow

1. Donor signs in and fills in the listing form.
2. AI and safety rules check it. The donor sees tags and warnings, then publishes.
3. Verified NGOs within 5–10 km see it on the feed and map with a countdown.
4. An NGO claims it and enters the pickup person's name and phone.
5. The listing locks. Both sides see each other's contact details, and the NGO receives a 4-digit OTP.
6. At the gate, the pickup person tells the donor the OTP. The donor enters it.
7. The listing is marked collected. The NGO may report stale food.

**Listing states:** `draft → live → claimed → collected`, with `expired` and `cancelled` as end states. If an NGO cancels a claim before expiry, the listing returns to `live`.

## 4. Functional requirements

### 4.1 Accounts

- F1. Email login through Supabase Auth; the user picks Donor or NGO at signup.
- F2. Donors provide name, organization and phone.
- F3. NGOs provide registration or ID proof and stay `pending` until an admin approves them.
- F4. Each role sees only its own dashboard and routes.

### 4.2 Donor view

- F5. Listing form fields: item, quantity and unit, veg or non-veg, time prepared, storage method (room temperature, refrigerated, hot-held), pickup-by time, address and map pin, optional notes.
- F6. Dashboard shows the donor's listings with status, countdown and claimant details.
- F7. Donor can edit or cancel a listing that is not yet claimed. Edits re-run the safety check.
- F8. Donor can cancel a claimed listing with a reason; the NGO sees it immediately.
- F9. Donor enters the OTP to confirm pickup. Five wrong attempts lock entry for 15 minutes.

### 4.3 NGO view

- F10. Feed and map of live listings within a selectable 5–10 km radius, sorted by time left.
- F11. Each card shows item, estimated servings, distance, countdown and AI tags.
- F12. Claim requires the pickup person's name and phone.
- F13. If two NGOs claim at once, exactly one succeeds; the other sees "Already claimed".
- F14. After claiming, the NGO sees donor contact details, exact address and the OTP.
- F15. NGO can release a claim.
- F16. Only the NGO that collected the food can report it, once per pickup, within 6 hours, with a reason and optional photo.

### 4.4 Expiry

- F17. Effective expiry is the earlier of the donor's pickup-by time and the safety rule limit.
- F18. The feed hides a listing as soon as it expires, using server time.
- F19. A Supabase Cron job runs every minute and marks uncollected listings `expired`, including claimed ones.
- F20. Claims and OTP checks on expired listings are rejected.

### 4.5 3-strike rule

- F21. Each valid report adds one strike to the donor.
- F22. At 3 strikes the account is suspended automatically, its live listings are removed and pending claims are cancelled.
- F23. Admin can dismiss a false report (removing the strike) or restore an account.

## 5. AI analysis and safety rules

**Gemini's job:** categorize the food, suggest tags (Veg, Non-veg, Dairy, Egg, Nuts, Gluten, Cooked rice) and estimate servings. It returns JSON in a fixed format.

**The rules engine's job:** decide warnings and blocks from time and storage. The AI cannot override it.

| Storage                     | Maximum time since preparation | Warning                    |
| --------------------------- | ------------------------------ | -------------------------- |
| Room temperature            | 2 hours                        | Under 30 minutes left      |
| Hot-held (60°C or above)    | 4 hours                        | Under 1 hour left          |
| Refrigerated (5°C or below) | 24 hours                       | Cooked rice, dairy or meat |

These limits are **conservative starting values, not certified rules**. A food safety professional should confirm them before real use. On very hot days (above 32°C), room-temperature food should be limited to 1 hour; for the MVP, show this as a warning to the donor.

- A1. Past the limit: publishing is blocked, with the reason shown.
- A2. Near the limit: the donor must acknowledge a warning.
- A3. Donor can correct AI tags before publishing. Allergen tags are labelled "AI suggested, confirm with donor".
- A4. The NGO view never says food is "safe" or allergen-free.
- A5. If Gemini fails or times out (8 seconds), the listing can still be published after rule checks, tagged "Not AI-checked".
- A6. User text is treated as data, and the response is validated before saving.

## 6. Tech stack and architecture

| Layer                    | Choice                                                                        |
| ------------------------ | ----------------------------------------------------------------------------- |
| Frontend                 | React, Vite, Tailwind CSS, React Router                                       |
| Database, login, storage | Supabase (Postgres, Auth, Storage, row-level security)                        |
| Live updates             | Supabase Realtime                                                             |
| Nearby search            | PostGIS                                                                       |
| Map                      | Leaflet with OpenStreetMap tiles (show attribution, follow tile usage policy) |
| AI                       | Gemini Flash model, called from a Supabase Edge Function                      |
| Scheduled jobs           | Supabase Cron                                                                 |
| Hosting                  | Vercel                                                                        |

**Server-side only**

- `analyze_listing` (Edge Function): calls Gemini, applies safety rules and saves the result.
- `publish_listing` (database function): rechecks rules and account status.
- `claim_listing` (database function): locks the row, creates the claim and OTP.
- `verify_otp` (database function): checks the code and attempt limit.
- `submit_report` (database function): validates the report, adds the strike, suspends at 3.

The Gemini key and Supabase service key must never be in frontend code.

## 7. Data model

| Table              | Key fields                                                                                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `profiles`         | id, role, name, organization, phone, verification_status, strike_count, is_suspended                                         |
| `listings`         | id, donor_id, item, quantity, unit, diet, prepared_at, storage, pickup_by, expires_at, location (geography), address, status |
| `listing_analysis` | listing_id, category, tags, est_servings, warnings, ai_checked                                                               |
| `claims`           | id, listing_id, ngo_id, pickup_name, pickup_phone, status, claimed_at, collected_at                                          |
| `claim_otps`       | claim_id, code, failed_attempts, locked_until                                                                                |
| `reports`          | id, claim_id (unique), reason, photo_path, status, created_at                                                                |

**Access rules**

- Users cannot edit their own role, verification status, strikes or suspension.
- Only the claiming NGO can read its OTP.
- Contact details are visible only to the two parties of a claim (and admin).
- Suspended or unverified users cannot post or claim, enforced in the database.

## 8. Screens

- **Shared:** landing, sign up, log in, profile.
- **Donor:** dashboard, new listing, AI review, listing detail with OTP entry.
- **NGO:** feed and map, listing detail, claim form, my claims with OTP, report form.
- **Admin:** NGO approvals, reports, suspended accounts.

Design mobile-first, since most posting and pickups will happen on phones.

## 9. Non-functional requirements

- Feed loads in under 3 seconds on 4G.
- All traffic over HTTPS; location and phone data used only for pickups.
- Warnings use text and icons, not color alone.
- Forms keep entered data if the network drops during submission.

## 10. Acceptance tests

1. Two NGOs claim the same listing at once: only one succeeds.
2. A countdown reaches zero: the card disappears and claiming fails.
3. A wrong OTP is rejected; the right one marks the listing collected.
4. A third valid report suspends the donor, who can no longer post.
5. An unverified NGO cannot see or claim listings, even through direct API calls.
6. Food past its storage limit cannot be published.

## 11. Milestones

| Phase | Deliverable                                            |
| ----- | ------------------------------------------------------ |
| 1     | Project setup, login, roles, database and access rules |
| 2     | Listing form, donor dashboard, expiry                  |
| 3     | Nearby feed, map, live updates                         |
| 4     | Claim lock and OTP                                     |
| 5     | Gemini analysis and safety rules                       |
| 6     | Reports, strikes, admin screen                         |
| 7     | Testing and Vercel deployment                          |

## 12. Risks and open questions

**Risks**

- Unsafe food reaches people: strict time limits, clear disclaimers, NGO inspects food at pickup.
- False reports: only completed pickups can report; admin can reverse.
- No NGO nearby: onboard a few local NGOs before launch.
- Fake locations or listings: phone verification in a later release.

**Open questions**

- What proof is enough to verify an individual volunteer?
- Should strikes expire after a period, such as 12 months?
- Which legal duties apply to food donation where you launch? In India, review FSSAI's rules on surplus food distribution.
