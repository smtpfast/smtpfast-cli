# Changelog

All notable changes to the smtpfast CLI. The spec sync workflow adds an entry for each release it publishes.

## [0.39.0] - 2027-01-01

Updated from the live API spec.

### New commands

- `smtpfast dedicated-ips list` (GET /v1/dedicated-ips): List dedicated IPs

### Changed commands

- `smtpfast broadcasts create`: new flags --template-syntax
- `smtpfast broadcasts update`: new flags --template-syntax
- `smtpfast emails metrics`: new flags --bots
- `smtpfast templates create`: new flags --template-syntax
- `smtpfast templates update`: new flags --template-syntax

## [0.38.0] - 2026-12-31

Updated from the live API spec.

### New commands

- `smtpfast events get` (GET /v1/events/{id}): Get an event

## [0.37.1] - 2026-12-30

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.37.0] - 2026-12-29

### New commands

- `smtpfast domains connect <id-or-name>`: prints the one-click Domain Connect link that adds a domain's sending records on Cloudflare, or with `--inbound` its MX record for receiving. `--open` opens it in a browser. It takes the domain name or its id, and says clearly when the DNS is not on Cloudflare or there is nothing to add.

## [0.36.0] - 2026-12-28

Updated from the live API spec.

### New commands

- `smtpfast emails review` (POST /v1/emails/review): Review an email before you send it

### Changed commands

- `smtpfast broadcasts create`: new flags --public-page
- `smtpfast broadcasts update`: new flags --public-page
- `smtpfast contacts list`: new flags --after, --before
- `smtpfast segments contacts`: new flags --after, --before
- `smtpfast suppressions list`: new flags --after, --before

## [0.35.0] - 2026-12-27

Updated from the live API spec.

### New commands

- `smtpfast received get-attachment-text` (GET /v1/emails/receiving/{id}/attachments/{attachment_id}/text): Get the text of an attachment

### Changed commands

- `smtpfast api-keys create`: new flags --preset
- `smtpfast received list`: new flags --since

## [0.34.0] - 2026-12-26

Updated from the live API spec.

### New commands

- `smtpfast dmarc create-domain` (POST /v1/dmarc/domains): Monitor a domain's DMARC reports
- `smtpfast dmarc delete-domain` (DELETE /v1/dmarc/domains/{id}): Stop monitoring a domain
- `smtpfast dmarc domain-sources` (GET /v1/dmarc/domains/{id}/sources): List who sends as a domain
- `smtpfast dmarc domains` (GET /v1/dmarc/domains): List DMARC monitored domains
- `smtpfast dmarc get-domain` (GET /v1/dmarc/domains/{id}): Get a DMARC monitored domain
- `smtpfast domains create-forwarding-rule` (POST /v1/domains/{id}/forwarding-rules): Create a forwarding rule
- `smtpfast domains delete-forwarding-rule` (DELETE /v1/domains/{id}/forwarding-rules/{rule_id}): Delete a forwarding rule
- `smtpfast domains forwarding-rules` (GET /v1/domains/{id}/forwarding-rules): List forwarding rules
- `smtpfast domains get-forwarding-rule` (GET /v1/domains/{id}/forwarding-rules/{rule_id}): Get a forwarding rule
- `smtpfast domains resend-forwarding-confirmation` (POST /v1/domains/{id}/forwarding-rules/{rule_id}/resend-confirmation): Resend forwarding confirmation links
- `smtpfast domains update-forwarding-rule` (PATCH /v1/domains/{id}/forwarding-rules/{rule_id}): Update a forwarding rule

### Changed commands

- `smtpfast broadcasts create`: new flags --scheduled-at, --send
- `smtpfast broadcasts duplicate`: new flags --name
- `smtpfast broadcasts list`: new flags --limit, --page
- `smtpfast broadcasts update`: new flags --scheduled-at, --send
- `smtpfast suppressions list`: new flags --page

## [0.33.0] - 2026-12-25

Updated from the live API spec.

### New commands

- `smtpfast deliverability create-placement-test` (POST /v1/deliverability/placement-tests): Run an inbox placement test
- `smtpfast deliverability get-placement-test` (GET /v1/deliverability/placement-tests/{id}): Get an inbox placement test
- `smtpfast deliverability placement-tests` (GET /v1/deliverability/placement-tests): List inbox placement tests
- `smtpfast logs get-request` (GET /v1/logs/requests/{id}): Get an API request
- `smtpfast logs request` (GET /v1/logs/requests): List API requests

### Changed commands

- `smtpfast contacts create`: new flags --columns, --confirm-consent, --files, --preview, --preview-token, --source, --statuses
- `smtpfast webhooks event-attempts`: new flags --after, --limit

## [0.32.0] - 2026-12-24

Updated from the live API spec.

### New commands

- `smtpfast automations duplicate` (POST /v1/automations/{id}/duplicate): Duplicate an automation
- `smtpfast template-folders create` (POST /v1/template-folders): Create a template folder
- `smtpfast template-folders delete` (DELETE /v1/template-folders/{id}): Remove a template folder
- `smtpfast template-folders get` (GET /v1/template-folders/{id}): Get a template folder
- `smtpfast template-folders list` (GET /v1/template-folders): List template folders
- `smtpfast template-folders update` (PATCH /v1/template-folders/{id}): Rename a template folder

### Changed commands

- `smtpfast api-keys create`: new flags --domain-id
- `smtpfast api-keys update`: new flags --domain-id
- `smtpfast broadcasts update`: new flags --expected-updated-at
- `smtpfast domains add`: new flags --custom-return-path
- `smtpfast emails list`: new flags --subject
- `smtpfast templates create`: new flags --folder-id
- `smtpfast templates list`: new flags --folder-id
- `smtpfast templates update`: new flags --folder-id

## [0.31.0] - 2026-12-23

Updated from the live API spec.

### New commands

- `smtpfast security-checks get` (GET /v1/security-checks): Get security checks
- `smtpfast security-checks run` (POST /v1/security-checks/run): Run security checks
- `smtpfast segments preview` (POST /v1/segments/preview): Preview segment rules
- `smtpfast segments refresh` (POST /v1/segments/{id}/refresh): Refresh a dynamic segment

### Changed commands

- `smtpfast broadcasts create`: new flags --design
- `smtpfast broadcasts update`: new flags --design
- `smtpfast segments create`: new flags --rules, --type
- `smtpfast segments update`: new flags --rules, --type
- `smtpfast templates create`: new flags --design
- `smtpfast templates update`: new flags --design

## [0.30.1] - 2026-12-22

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.30.0] - 2026-12-21

Updated from the live API spec.

### New commands

- `smtpfast contacts cancel-import` (POST /v1/contacts/imports/{id}/cancel): Cancel a contact import
- `smtpfast contacts get-import` (GET /v1/contacts/imports/{id}): Get a contact import
- `smtpfast contacts imports` (GET /v1/contacts/imports): List contact imports
- `smtpfast emails estimate-validation` (POST /v1/emails/validate/estimate): Estimate the cost of a validation batch

## [0.29.2] - 2026-12-20

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.29.1] - 2026-12-19

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.29.0] - 2026-12-18

Updated from the live API spec.

### Changed commands

- `smtpfast domains add`: new flags --click-tracking, --open-tracking, --transactional-tracking
- `smtpfast domains update-receiving`: new flags --click-tracking, --open-tracking, --transactional-tracking

## [0.28.0] - 2026-12-17

Updated from the live API spec.

### Changed commands

- `smtpfast domains add`: new flags --region

## [0.27.0] - 2026-12-16

Updated from the live API spec.

### New commands

- `smtpfast forms submissions` (GET /v1/forms/{id}/submissions): List form submissions

## [0.26.0] - 2026-12-16

Updated from the live API spec.

### New commands

- `smtpfast feedback submit` (POST /v1/feedback): Submit product feedback

## [0.25.1] - 2026-12-14

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.25.0] - 2026-12-13

Updated from the live API spec.

### New commands

- `smtpfast agents create` (POST /v1/agents): Create agent
- `smtpfast agents delete` (DELETE /v1/agents/{id}): Delete agent
- `smtpfast agents get` (GET /v1/agents/{id}): Get agent
- `smtpfast agents list` (GET /v1/agents): List agents
- `smtpfast agents rotate-key` (POST /v1/agents/{id}/rotate-key): Rotate agent key
- `smtpfast agents update` (PATCH /v1/agents/{id}): Update agent
- `smtpfast deliverability get` (GET /v1/deliverability): Get deliverability insights
- `smtpfast reports deliverability` (GET /v1/reports/deliverability): Get the monthly deliverability report

## [0.24.0] - 2026-12-12

Updated from the live API spec.

### Changed commands

- `smtpfast emails send`: new flags --topic-id
- `smtpfast forms create`: new flags --custom-fields
- `smtpfast forms update`: new flags --custom-fields

## [0.23.0] - 2026-12-11

Updated from the live API spec.

### New commands

- `smtpfast automations send-step-test` (POST /v1/automations/{id}/steps/{key}/test): Send a test of an automation email step

### Changed commands

- `smtpfast contacts create`: new flags --existing, --on-conflict, --skip-invalid, --topics

## [0.22.0] - 2026-12-10

Updated from the live API spec.

### New commands

- `smtpfast automations activate` (POST /v1/automations/{id}/activate): Activate an automation
- `smtpfast automations archive` (POST /v1/automations/{id}/archive): Archive an automation
- `smtpfast automations cancel-run` (POST /v1/automations/{id}/runs/{runId}/cancel): Cancel an automation run
- `smtpfast automations create` (POST /v1/automations): Create an automation
- `smtpfast automations delete` (DELETE /v1/automations/{id}): Delete an automation
- `smtpfast automations get` (GET /v1/automations/{id}): Get an automation
- `smtpfast automations get-metrics` (GET /v1/automations/{id}/metrics): Get automation metrics
- `smtpfast automations get-run` (GET /v1/automations/{id}/runs/{runId}): Get an automation run
- `smtpfast automations list` (GET /v1/automations): List automations
- `smtpfast automations pause` (POST /v1/automations/{id}/pause): Pause an automation
- `smtpfast automations publish` (POST /v1/automations/{id}/publish): Publish an automation
- `smtpfast automations resume` (POST /v1/automations/{id}/resume): Resume an automation
- `smtpfast automations runs` (GET /v1/automations/{id}/runs): List automation runs
- `smtpfast automations start-run` (POST /v1/automations/{id}/runs): Start an automation run
- `smtpfast automations update` (PATCH /v1/automations/{id}): Update an automation
- `smtpfast emails validate` (POST /v1/emails/validate): Validate an email address
- `smtpfast emails validate-batch` (POST /v1/emails/validate/batch): Validate up to 100 addresses
- `smtpfast events create` (POST /v1/events): Send an event
- `smtpfast events list` (GET /v1/events): List events
- `smtpfast events send` (POST /v1/events/send): Send an event (Resend path)

### Changed commands

- `smtpfast contacts create`: new flags --trigger-automations

## [0.21.0] - 2026-12-09

Updated from the live API spec.

### Changed commands

- `smtpfast domains update-receiving`: new flags --feedback-forwarding; now optional: --receiving-enabled

## [0.20.4] - 2026-12-08

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.20.3] - 2026-12-07

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.20.2] - 2026-12-05

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.20.1] - 2026-12-05

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.20.0] - 2026-12-03

Updated from the live API spec.

### Changed commands

- `smtpfast webhooks create`: now optional: --events

## [0.19.2] - 2026-12-01

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.19.1] - 2026-11-30

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.19.0] - 2026-11-29

Updated from the live API spec.

### Changed commands

- `smtpfast api-keys create`: new flags --allowed-recipients, --inbox-ids, --mcp-confirmations, --send-limit-per-day, --send-limit-per-hour
- `smtpfast api-keys update`: new flags --allowed-recipients, --inbox-ids, --mcp-confirmations, --send-limit-per-day, --send-limit-per-hour

## [0.18.1] - 2026-11-24

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.18.0] - 2026-11-23

Updated from the live API spec.

### New commands

- `smtpfast contacts topics` (GET /v1/contacts/{id}/topics): List a contact's topics
- `smtpfast contacts update-topics` (PATCH /v1/contacts/{id}/topics): Update a contact's topics
- `smtpfast topics create` (POST /v1/topics): Create a topic
- `smtpfast topics delete` (DELETE /v1/topics/{id}): Delete a topic
- `smtpfast topics get` (GET /v1/topics/{id}): Retrieve a topic
- `smtpfast topics list` (GET /v1/topics): List topics
- `smtpfast topics update` (PATCH /v1/topics/{id}): Update a topic

### Changed commands

- `smtpfast api-keys create`: new flags --smtp-category
- `smtpfast api-keys update`: new flags --smtp-category
- `smtpfast broadcasts audience`: new flags --topic-id
- `smtpfast broadcasts create`: new flags --topic-id
- `smtpfast broadcasts update`: new flags --topic-id
- `smtpfast contacts list`: new flags --topic-id
- `smtpfast forms create`: new flags --consent-text, --topic-id
- `smtpfast forms update`: new flags --consent-text, --topic-id

## [0.17.11] - 2026-11-23

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.10] - 2026-11-22

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.9] - 2026-11-18

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.8] - 2026-11-18

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.7] - 2026-11-18

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.6] - 2026-11-17

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.5] - 2026-11-17

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.4] - 2026-11-09

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.3] - 2026-11-07

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.2] - 2026-11-06

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.1] - 2026-11-06

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.17.0] - 2026-11-03

Updated from the live API spec.

### New commands

- `smtpfast inboxes get-draft-attachment` (GET /v1/inboxes/{inbox_id}/drafts/{draft_id}/attachments/{attachment_id}): Retrieve a draft attachment

### Changed commands

- `smtpfast inboxes create-draft`: new flags --attachments
- `smtpfast inboxes forward-thread-email`: new flags --attachments
- `smtpfast inboxes reply-to-thread-email`: new flags --attachments
- `smtpfast inboxes update-draft`: new flags --attachments

## [0.16.0] - 2026-11-02

Updated from the live API spec.

### New commands

- `smtpfast inboxes create-thread-note` (POST /v1/inboxes/{inbox_id}/threads/{thread_id}/notes): Add a thread note
- `smtpfast inboxes delete-thread-note` (DELETE /v1/inboxes/{inbox_id}/threads/{thread_id}/notes/{note_id}): Delete a thread note
- `smtpfast inboxes thread-notes` (GET /v1/inboxes/{inbox_id}/threads/{thread_id}/notes): List thread notes

### Changed commands

- `smtpfast inboxes update-thread`: new flags --assignee-email

## [0.15.0] - 2026-10-30

Updated from the live API spec.

### New commands

- `smtpfast account activation` (GET /v1/account/activation): Whether the account is active
- `smtpfast account create-activation-checkout` (POST /v1/account/activation/checkout): Activate with a paid plan
- `smtpfast account redeem-activation-invite` (POST /v1/account/activation/invite): Activate with an invite code
- `smtpfast account request-free-trial` (POST /v1/account/activation/free-trial): Ask for the free plan
- `smtpfast billing create-checkout` (POST /v1/billing/checkout): Get a link to start or change a plan
- `smtpfast billing create-portal-session` (POST /v1/billing/portal): Get a link to the billing portal
- `smtpfast billing get` (GET /v1/billing): Get the plan and usage
- `smtpfast billing invoices` (GET /v1/billing/invoices): List invoices
- `smtpfast cli create-device-code` (POST /v1/cli/device): Start a CLI login
- `smtpfast cli exchange-device-code` (POST /v1/cli/token): Collect the CLI login key
- `smtpfast cli start-signup` (POST /v1/cli/signup): Start a signup from the CLI
- `smtpfast cli verify-signup` (POST /v1/cli/signup/verify): Finish a CLI signup with the emailed code

## [0.14.1] - 2026-10-24

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.14.0] - 2026-10-23

Updated from the live API spec.

### Changed commands

- `smtpfast emails metrics`: new flags --include

## [0.13.1] - 2026-10-22

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.13.0] - 2026-10-18

Updated from the live API spec.

### New commands

- `smtpfast link-domains get-connect` (GET /v1/link-domains/{id}/domain-connect): Check one-click DNS setup for a link domain
- `smtpfast link-domains start-connect` (POST /v1/link-domains/{id}/domain-connect): Set up a link domain's DNS in one click

## [0.12.0] - 2026-10-15

Updated from the live API spec.

### New commands

- `smtpfast broadcasts archive` (POST /v1/broadcasts/{id}/archive): Archive a broadcast
- `smtpfast broadcasts unarchive` (POST /v1/broadcasts/{id}/unarchive): Unarchive a broadcast

### Changed commands

- `smtpfast broadcasts list`: new flags --archived

## [0.11.0] - 2026-10-12

Updated from the live API spec.

### Changed commands

- `smtpfast emails send`: new flags --track-clicks, --track-opens

## [0.10.1] - 2026-10-11

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.10.0] - 2026-10-11

Updated from the live API spec.

### New commands

- `smtpfast link-domains create` (POST /v1/link-domains): Add a link domain
- `smtpfast link-domains delete` (DELETE /v1/link-domains/{id}): Delete a link domain
- `smtpfast link-domains get` (GET /v1/link-domains/{id}): Get a link domain
- `smtpfast link-domains list` (GET /v1/link-domains): List link domains
- `smtpfast link-domains refresh` (POST /v1/link-domains/{id}/refresh): Refresh a link domain's status

## [0.9.0] - 2026-10-11

Updated from the live API spec.

### Changed commands

- `smtpfast broadcasts create`: new flags --send-over-minutes
- `smtpfast broadcasts send`: new flags --send-over-minutes
- `smtpfast broadcasts update`: new flags --send-over-minutes
- `smtpfast contacts create`: new flags --contacts; now optional: --email
- `smtpfast contacts list`: new flags --page

## [0.8.0] - 2026-10-10

Updated from the live API spec.

### Changed commands

- `smtpfast emails send`: new flags --category
- `smtpfast suppressions create`: new flags --scope

## [0.7.2] - 2026-10-10

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.7.1] - 2026-10-09

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.7.0] - 2026-10-07

Updated from the live API spec.

### Changed commands

- `smtpfast segments update`: now optional: --name
- `smtpfast templates update`: now optional: --name

## [0.6.2] - 2026-10-06

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.6.1] - 2026-10-05

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.6.0] - 2026-10-04

Updated from the live API spec.

### New commands

- `smtpfast inboxes get-label` (GET /v1/inboxes/{inbox_id}/labels/{label_id}): Retrieve a label
- `smtpfast team get-invite` (GET /v1/team/invites/{id}): Retrieve a pending invitation

### Changed commands

- `smtpfast forms create`: new flags --confirmation-email-from, --welcome-email-enabled, --welcome-email-from, --welcome-email-markdown, --welcome-email-subject
- `smtpfast forms update`: new flags --confirmation-email-from, --welcome-email-enabled, --welcome-email-from, --welcome-email-markdown, --welcome-email-subject

## [0.5.1] - 2026-10-03

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.5.0] - 2026-10-03

Updated from the live API spec.

### Changed commands

- `smtpfast webhooks create`: new flags --format
- `smtpfast webhooks replace`: new flags --format
- `smtpfast webhooks update`: new flags --format

## [0.4.0] - 2026-10-03

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.3.0] - 2026-10-03

Updated from the live API spec.

The API spec changed, but no command, argument or flag did. Help text may have changed.

## [0.2.2] - 2026-10-03

### Changed

- The release workflow no longer reads an npm token at all; publishing relies only on trusted publishing.

## [0.2.1] - 2026-10-03

### Changed

- Releases are published with npm trusted publishing: GitHub Actions proves its identity to npm, so no npm token is stored anywhere. Each version carries provenance that links it to the commit and workflow that built it.

## [0.2.0] - 2026-10-03

Updated from the live API spec.

### New commands

- `smtpfast broadcasts audience` (GET /v1/broadcasts/audience): Preview a broadcast audience
- `smtpfast broadcasts recipients` (GET /v1/broadcasts/{id}/recipients): List broadcast recipients
- `smtpfast contacts add-to-segment` (POST /v1/contacts/{id}/segments/{segment_id}): Add a contact to a segment
- `smtpfast contacts delete-many` (DELETE /v1/contacts): Delete contacts in bulk
- `smtpfast contacts remove-from-segment` (DELETE /v1/contacts/{id}/segments/{segment_id}): Remove a contact from a segment
- `smtpfast contacts segments` (GET /v1/contacts/{id}/segments): List a contact's segments
- `smtpfast domains delete` (DELETE /v1/domains/{id}): Delete a domain
- `smtpfast domains start-cloudflare-connect` (POST /v1/domains/{id}/domain-connect/cloudflare): Set up sending DNS on Cloudflare in one click
- `smtpfast domains start-cloudflare-inbound-connect` (POST /v1/domains/{id}/domain-connect/cloudflare-inbound): Set up receiving DNS on Cloudflare in one click
- `smtpfast emails clicked-links` (GET /v1/emails/clicked-links): List clicked links
- `smtpfast emails metrics` (GET /v1/emails/metrics): Retrieve email metrics
- `smtpfast forms preview-welcome-email` (POST /v1/forms/{id}/welcome-preview): Preview a form's welcome email
- `smtpfast inboxes create` (POST /v1/inboxes): Create an inbox
- `smtpfast inboxes create-draft` (POST /v1/inboxes/{inbox_id}/drafts): Create a draft
- `smtpfast inboxes create-label` (POST /v1/inboxes/{inbox_id}/labels): Create a label
- `smtpfast inboxes delete` (DELETE /v1/inboxes/{inbox_id}): Delete an inbox
- `smtpfast inboxes delete-draft` (DELETE /v1/inboxes/{inbox_id}/drafts/{draft_id}): Delete a draft
- `smtpfast inboxes delete-label` (DELETE /v1/inboxes/{inbox_id}/labels/{label_id}): Delete a label
- `smtpfast inboxes delete-thread` (DELETE /v1/inboxes/{inbox_id}/threads/{thread_id}): Delete a thread
- `smtpfast inboxes drafts` (GET /v1/inboxes/{inbox_id}/drafts): List drafts
- `smtpfast inboxes forward-thread-email` (POST /v1/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward): Forward a thread email
- `smtpfast inboxes get` (GET /v1/inboxes/{inbox_id}): Retrieve an inbox
- `smtpfast inboxes get-draft` (GET /v1/inboxes/{inbox_id}/drafts/{draft_id}): Retrieve a draft
- `smtpfast inboxes get-thread` (GET /v1/inboxes/{inbox_id}/threads/{thread_id}): Retrieve a thread
- `smtpfast inboxes get-thread-email` (GET /v1/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}): Retrieve a thread email
- `smtpfast inboxes labels` (GET /v1/inboxes/{inbox_id}/labels): List labels
- `smtpfast inboxes list` (GET /v1/inboxes): List inboxes
- `smtpfast inboxes reply-to-thread-email` (POST /v1/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply): Reply to a thread email
- `smtpfast inboxes send-draft` (POST /v1/inboxes/{inbox_id}/drafts/{draft_id}/send): Send a draft
- `smtpfast inboxes thread-emails` (GET /v1/inboxes/{inbox_id}/threads/{thread_id}/emails): List thread emails
- `smtpfast inboxes threads` (GET /v1/inboxes/{inbox_id}/threads): List threads
- `smtpfast inboxes update` (PATCH /v1/inboxes/{inbox_id}): Update an inbox
- `smtpfast inboxes update-draft` (PATCH /v1/inboxes/{inbox_id}/drafts/{draft_id}): Update a draft
- `smtpfast inboxes update-label` (PATCH /v1/inboxes/{inbox_id}/labels/{label_id}): Update a label
- `smtpfast inboxes update-thread` (PATCH /v1/inboxes/{inbox_id}/threads/{thread_id}): Update a thread
- `smtpfast received mark` (PATCH /v1/emails/receiving): Mark received emails read or unread
- `smtpfast received update` (PATCH /v1/emails/receiving/{id}): Mark a received email read or unread
- `smtpfast suppressions add-batch` (POST /v1/suppressions/batch/add): Suppress addresses in bulk
- `smtpfast suppressions remove-batch` (POST /v1/suppressions/batch/remove): Remove suppressions in bulk
- `smtpfast team create-invite` (POST /v1/team/invites): Invite someone to the team
- `smtpfast team invites` (GET /v1/team/invites): List pending invitations
- `smtpfast team members` (GET /v1/team/members): List team members
- `smtpfast team remove-member` (DELETE /v1/team/members/{id}): Remove a member
- `smtpfast team revoke-invite` (DELETE /v1/team/invites/{id}): Revoke an invitation
- `smtpfast team update-member` (PATCH /v1/team/members/{id}): Change a member's role or billing access
- `smtpfast templates create` (POST /v1/templates): Create a template
- `smtpfast templates delete` (DELETE /v1/templates/{id}): Delete a template
- `smtpfast templates duplicate` (POST /v1/templates/{id}/duplicate): Duplicate a template
- `smtpfast templates get` (GET /v1/templates/{id}): Get a template
- `smtpfast templates list` (GET /v1/templates): List templates
- `smtpfast templates publish` (POST /v1/templates/{id}/publish): Publish a template
- `smtpfast templates update` (PATCH /v1/templates/{id}): Update a template
- `smtpfast webhooks event-attempts` (GET /v1/webhooks/{id}/events/{event_id}/attempts): List the attempts of a webhook event
- `smtpfast webhooks events` (GET /v1/webhooks/{id}/events): List webhook events
- `smtpfast webhooks get-event` (GET /v1/webhooks/{id}/events/{event_id}): Retrieve a webhook event
- `smtpfast webhooks replay-event` (POST /v1/webhooks/{id}/events/{event_id}/replay): Replay a webhook event
- `smtpfast webhooks rotate-signing-secret` (POST /v1/webhooks/{id}/signing-secret/rotate): Rotate a webhook signing secret

### Changed commands

- `smtpfast broadcasts create`: new flags --template-id; now optional: --name
- `smtpfast broadcasts update`: new flags --template-id; now optional: --name
- `smtpfast contact-properties create`: new flags --fallback-value, --key, --type
- `smtpfast contact-properties update`: new flags --fallback-value
- `smtpfast emails send`: new flags --bcc, --cc, --headers, --reply-to, --scheduled-at, --tags, --template; now optional: --from, --subject
- `smtpfast received list`: new flags --domain-id, --q, --to, --unread

## [0.1.0] - 2026-10-03

First release.

- A command for each of the 78 operations in the SMTPfast API spec, generated from the OpenAPI document.
- Hand-written commands: `send`, `domains verify --wait`, `logs tail`, `api`, `login`, `logout`, `whoami`, `profiles`, `commands`, `completion` and `version`.
- Named profiles, with the key stored in a config file readable only by its owner.
- Tables on a terminal, JSON when piped, and `--quiet` for ids.
- One retry on HTTP 429 after `Retry-After`, and `--idempotency-key` on any command.
- A background refresh of the live spec, so new API operations run before the next release.
- Completion for bash, zsh and fish.
- Standalone binaries for Linux, macOS and Windows.
