# smtpfast

The command-line tool for [SMTPfast](https://smtpfa.st), the Resend-compatible email API.
Send email, manage domains, contacts and webhooks, and call every API endpoint from a terminal or a script.

- [Install](#install)
- [Quick start](#quick-start)
- [Sign up from the terminal](#sign-up-from-the-terminal)
- [Authentication and profiles](#authentication-and-profiles)
- [Examples](#examples)
- [How commands map to the API](#how-commands-map-to-the-api)
- [Output and errors](#output-and-errors)
- [How it stays up to date](#how-it-stays-up-to-date)
- [Command reference](#command-reference)
- [Exit codes](#exit-codes)
- [Environment variables](#environment-variables)
- [Contributing](#contributing)

API documentation: <https://smtpfa.st/docs>

## Install

With Node 18 or later:

```sh
npx smtpfast --help        # run it without installing
npm install -g smtpfast    # or install it
```

With Homebrew on macOS or Linux (no Node needed):

```sh
brew install smtpfast/tap/smtpfast
```

Or download a standalone binary from the [latest release](https://github.com/smtpfast/smtpfast-cli/releases/latest). It does not need Node.

```sh
# Pick your platform: linux-x64, linux-arm64, darwin-x64, darwin-arm64
curl -fsSL -o smtpfast https://github.com/smtpfast/smtpfast-cli/releases/latest/download/smtpfast-linux-x64
chmod +x smtpfast
sudo mv smtpfast /usr/local/bin/
```

On Windows, download `smtpfast-windows-x64.exe`. Each release has a `SHA256SUMS` file to check the download. If macOS blocks a binary you downloaded in a browser, run `xattr -d com.apple.quarantine smtpfast`.

## Quick start

```sh
npx smtpfast init
```

`init` does the setup the dashboard would: it logs you in or signs you up, activates a new account, adds a domain, sets its DNS records through Domain Connect when your DNS host supports it (or prints them), waits until the domain is verified and offers a test email to your own address. Each step is skipped when it is already done, so you can run it again.

With an account and a verified domain:

```sh
smtpfast login
smtpfast send --from hello@yourapp.com --to you@example.com --subject "Hello" --text "It works"
smtpfast emails get <id>
```

`login` shows a code and opens the approval page in your browser. A team owner or admin approves it there and picks the team, and the CLI gets an API key of its own, named after the machine. `send` prints the new email's id. `emails get` shows its status.

## Sign up from the terminal

```sh
smtpfast signup                       # asks for your address, then the code from the email
smtpfast activate                     # pay for a plan, request the free plan, or use an invite code
smtpfast init --domain mail.example.com
```

`signup` emails an 8-digit code; entering it creates the account and saves its first API key in the profile, as `login` does. A new account is pending until it is activated, as on the website. Until then the key only works for `smtpfast activate`. `activate --plan growth` opens Stripe Checkout and waits for the payment, `activate --free-trial "what you will send"` asks for the free plan (a person reviews it and emails you), and `activate --invite <code>` uses an invite code. The account has no password; to use the dashboard later, set one with Forgot password on the login page.

For an agent, without prompts:

```sh
smtpfast signup --email you@example.com --send-only --json     # prints signup_id
smtpfast signup --signup-id <id> --code 4831-0927 --plan growth
smtpfast init --domain mail.example.com --test-email --json
```

`signup --email` also reads the code from stdin. `init` asks nothing without a terminal: pass `--domain`, and `--test-email` for the test email. It goes to the address `signup` saved in the profile, or to `--to`. `--no-domain-connect` prints the DNS records instead of opening the Domain Connect link, `--no-wait` checks the domain once, and `--timeout 30m` waits longer.

## Authentication and profiles

The CLI looks for an API key in this order:

1. The `--api-key` flag
2. The `SMTPFAST_API_KEY` environment variable
3. The current profile in `~/.config/smtpfast/config.json`

`smtpfast login` without a key logs in through the browser: it prints a code and a link, opens the link, and waits until the code is approved or denied. The new key is a normal API key called `CLI on <hostname> (<date>)`; it is listed under API keys in the dashboard, where you can revoke it. Ask for fewer scopes with `--scopes email:send,email:read,domain:read`, and use `--no-browser` on a machine without one (the link works from any device). The code expires after ten minutes.

To store a key you already have, pass `--api-key`, pipe it on stdin, or run `smtpfast login --paste` to paste it without showing it. With an empty stdin, as in an agent's shell, login uses the browser flow and prints the link for a person to open.

`smtpfast login` writes the key to a profile. The file is readable only by you (mode 600), and a new config directory gets mode 700. If `config.json` is a symbolic link, the CLI refuses to write the key. Keep keys for several accounts or environments in named profiles:

```sh
smtpfast login --profile staging --base-url https://staging.example.com/api
smtpfast profiles list
smtpfast profiles use staging
smtpfast whoami --profile default
smtpfast logout --profile staging
```

The profile comes from `--profile`, then `SMTPFAST_PROFILE`, then the current profile. The base URL comes from `--base-url`, then `SMTPFAST_BASE_URL`, then the profile, then `https://smtpfa.st/api`.

`smtpfast whoami` shows the team, plan and scopes of the key in use. In CI, set `SMTPFAST_API_KEY` as a secret. You do not need to log in. To log in from a script, pipe the key: `echo "$KEY" | smtpfast login`.

## Examples

### Send an email with an attachment

```sh
smtpfast send \
  --from "Acme Billing <billing@acme.com>" \
  --to jane@example.com \
  --subject "Your invoice" \
  --html-file invoice.html \
  --attach invoice.pdf
```

The CLI reads each file and sends it base64 encoded. Repeat `--to`, `--cc`, `--bcc` and `--attach` as needed. Use `--text-file -` to read the body from stdin.

### Schedule an email

```sh
smtpfast send --from hi@acme.com --to jane@example.com --subject "Tomorrow" \
  --text "See you soon" --scheduled-at 2026-11-01T09:00:00Z

smtpfast emails update <id> --scheduled-at 2026-11-02T09:00:00Z   # move it
smtpfast emails cancel <id>                                        # or cancel it
```

### Add and verify a domain

```sh
smtpfast domains add --domain acme.com
smtpfast domains verify acme.com --wait --timeout 30m
```

`domains add` prints the DNS records to create. `domains verify --wait` checks the domain every 10 seconds and prints the DKIM, SPF, DMARC and MAIL FROM results until the domain is verified. It exits with code 1 if the timeout passes first. You can pass the domain name or its id.

### Add the DNS records on Cloudflare in one click

```sh
smtpfast domains connect acme.com --open
smtpfast domains connect acme.com --inbound    # the MX record for receiving
```

When the domain's DNS is on Cloudflare, `domains connect` prints a Domain Connect link. Open it (or pass `--open`), approve the change in Cloudflare, and the records are added for you. Nothing changes until you approve. It exits with code 1 when the DNS is somewhere else, when the domain is already verified, or with `--inbound`, when receiving is off or already works. `--json` prints the API response.

### Follow email events as they happen

```sh
smtpfast logs tail
smtpfast logs tail --type bounced,complained
smtpfast logs tail --recipient jane@example.com --json | jq .
```

`logs tail` prints recent events, then new ones, oldest first. Press Ctrl-C to stop. It needs a key with the `logs:read` scope.

### Import contacts from a JSON file

The API creates one contact per request. Pipe each object in the file to `contacts create`:

```sh
# contacts.json: [{"email": "jane@example.com", "first_name": "Jane"}, ...]
jq -c '.[]' contacts.json | while read -r contact; do
  printf '%s' "$contact" | smtpfast contacts create --data - --quiet
done
```

### Create a webhook

```sh
smtpfast webhooks create --url https://acme.com/hooks/smtpfast --events email.delivered,email.bounced
smtpfast webhooks test <id>
smtpfast webhooks deliveries <id>
```

### Call any endpoint

```sh
smtpfast api GET /v1/usage
smtpfast api POST /v1/contacts --data '{"email":"jane@example.com"}'
```

`api` uses the same key, base URL, retries and output as every other command. The CLI refuses any request whose final URL is not under the base URL.

## How commands map to the API

Each API operation is a command: `smtpfast <group> <command> [args] [flags]`.

- The group is the resource: `emails`, `domains`, `contacts`, `webhooks` and so on. Received mail is under `received`. The key's own details are under `account`.
- Path parameters are positional arguments. `POST /v1/webhooks/{id}/deliveries/{delivery_id}/retry` is `smtpfast webhooks retry-delivery <id> <delivery_id>`. An argument cannot be `.` or `..`.
- Query parameters and body fields are flags in kebab case. `scheduled_at` is `--scheduled-at`. The exact API name works too.
- A list takes a repeated flag or a comma list: `--to a@x.com --to b@x.com` or `--to a@x.com,b@x.com`.
- A boolean is `--flag` or `--no-flag`.
- A flag that takes a value always takes the next word, even one that starts with a dash. `--subject --help` sets the subject to `--help`.
- Global flags like `--json` and `--profile` go before or after the command. After `--`, every word is an argument.
- An object takes JSON or `key=value` pairs: `--properties '{"plan":"pro"}'` or `--properties plan=pro`.
- `--data` sends a whole body: inline JSON, `@file.json`, or `-` for stdin. Flags override fields from `--data`.

Every command has help with its flags, their types, the required ones and an example:

```sh
smtpfast emails --help         # the commands in a group
smtpfast emails send --help    # one command
smtpfast commands              # every command
```

A few commands are written by hand for a smoother workflow: `send`, `domains verify --wait`, `domains connect`, `logs tail` and `api`, plus `login`, `logout`, `whoami` and `profiles`. They call the same API.

## Output and errors

On a terminal, lists print as tables and single objects as keys and values. When you pipe the output, or pass `--json`, the CLI prints the API response as JSON. `--quiet` (`-q`) prints only ids.

```sh
smtpfast contacts list --json | jq -r '.data[].email'
id=$(smtpfast send --from hi@acme.com --to jane@example.com --subject Hi --text Hi --quiet)
```

Errors go to stderr with the HTTP status and the API's message. When a key lacks a scope, the CLI names the scope. On HTTP 429 the CLI waits for the `Retry-After` time and tries once more. Pass `--idempotency-key` to make a retried send safe. `--debug` prints each request and response status to stderr. Errors and debug output never show the API key. If a response repeats the key, the CLI prints `[redacted]` in its place. Set `NO_COLOR` to turn colors off.

## How it stays up to date

New API endpoints become commands without code changes in this repo:

- Each release ships a manifest generated from the API's OpenAPI spec.
- When the API spec changes, a workflow in this repo regenerates the manifest, runs the tests and publishes a new version: minor when commands or flags change, patch when only help text does.
- Between releases, the CLI downloads the live spec in the background, at most once a day. Operations that are new in it run right away. `smtpfast --version` and `smtpfast commands` tell you when your version is behind.

The background download never blocks or fails a command, and it never sends your key. Each base URL has its own cache, so a staging profile never shows production's commands. Turn it off with `--no-update-check` or `SMTPFAST_NO_UPDATE_CHECK=1`. [docs/keeping-in-sync.md](docs/keeping-in-sync.md) explains the whole flow.

## Shell completion

```sh
source <(smtpfast completion bash)   # add this line to ~/.bashrc
source <(smtpfast completion zsh)    # add this line to ~/.zshrc, after compinit
smtpfast completion fish | source    # or save it in ~/.config/fish/completions/smtpfast.fish
```

The script asks the CLI for candidates each time, so new commands complete without reinstalling it.

## Command reference

<!-- BEGIN COMMAND REFERENCE -->
<!-- Generated by scripts/generate.ts from spec/openapi.json. Do not edit by hand. -->

234 API operations in 31 groups, plus the hand-written commands below.

#### Hand-written commands

| Command | What it does |
| --- | --- |
| `smtpfast send` | Send an email |
| `smtpfast init` | Set up sending from the terminal: account, domain, DNS, verification and a test email |
| `smtpfast signup` | Create an SMTPfast account from the terminal |
| `smtpfast activate` | Activate a new account: pay for a plan, request the free plan, or use an invite code |
| `smtpfast login` | Log in through the browser, or store an API key |
| `smtpfast logout` | Remove the stored API key |
| `smtpfast whoami` | Show the team, plan and scopes of the API key in use |
| `smtpfast profiles <list\|use\|remove> [name]` | List, switch and remove stored profiles |
| `smtpfast api <method> <path>` | Make a raw API request |
| `smtpfast commands` | List every command |
| `smtpfast completion <bash\|zsh\|fish>` | Print a shell completion script |
| `smtpfast version` | Show the version and whether the live API is ahead of it |
| `smtpfast domains connect <id-or-name>` | Get a one-click link that adds a domain's DNS records on Cloudflare |
| `smtpfast domains verify <id-or-name>` | Verify a domain, and optionally wait until its DNS records pass |
| `smtpfast logs tail` | Print email events as they happen |

#### account

The API key's scopes, plan, rate limit and usage

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast account activation` | `GET /v1/account/activation` | Whether the account is active |
| `smtpfast account capabilities` | `GET /v1/me` | What this API key can do |
| `smtpfast account create-activation-checkout` | `POST /v1/account/activation/checkout` | Activate with a paid plan |
| `smtpfast account redeem-activation-invite` | `POST /v1/account/activation/invite` | Activate with an invite code |
| `smtpfast account request-free-trial` | `POST /v1/account/activation/free-trial` | Ask for the free plan |
| `smtpfast account usage` | `GET /v1/usage` | Usage against the plan |

#### agents

An inbox and an API key limited to it, made, suspended, rotated and deleted in one call

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast agents create` | `POST /v1/agents` | Create agent |
| `smtpfast agents delete <id>` | `DELETE /v1/agents/{id}` | Delete agent |
| `smtpfast agents get <id>` | `GET /v1/agents/{id}` | Get agent |
| `smtpfast agents list` | `GET /v1/agents` | List agents |
| `smtpfast agents rotate-key <id>` | `POST /v1/agents/{id}/rotate-key` | Rotate agent key |
| `smtpfast agents update <id>` | `PATCH /v1/agents/{id}` | Update agent |

#### analytics

Email sending analytics and metrics

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast analytics get` | `GET /v1/analytics` | Get analytics |

#### api-keys

Create, list, and revoke API keys

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast api-keys create` | `POST /v1/api-keys` | Create API key |
| `smtpfast api-keys list` | `GET /v1/api-keys` | List API keys |
| `smtpfast api-keys revoke <id>` | `DELETE /v1/api-keys/{id}` | Revoke API key |
| `smtpfast api-keys update <id>` | `PATCH /v1/api-keys/{id}` | Update API key |

#### automations

Flows each contact goes through on their own: a trigger, then emails, waits and conditions, in Resend-compatible steps and connections

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast automations activate <id>` | `POST /v1/automations/{id}/activate` | Activate an automation |
| `smtpfast automations archive <id>` | `POST /v1/automations/{id}/archive` | Archive an automation |
| `smtpfast automations cancel-run <id> <runId>` | `POST /v1/automations/{id}/runs/{runId}/cancel` | Cancel an automation run |
| `smtpfast automations create` | `POST /v1/automations` | Create an automation |
| `smtpfast automations delete <id>` | `DELETE /v1/automations/{id}` | Delete an automation |
| `smtpfast automations duplicate <id>` | `POST /v1/automations/{id}/duplicate` | Duplicate an automation |
| `smtpfast automations get <id>` | `GET /v1/automations/{id}` | Get an automation |
| `smtpfast automations get-metrics <id>` | `GET /v1/automations/{id}/metrics` | Get automation metrics |
| `smtpfast automations get-run <id> <runId>` | `GET /v1/automations/{id}/runs/{runId}` | Get an automation run |
| `smtpfast automations list` | `GET /v1/automations` | List automations |
| `smtpfast automations pause <id>` | `POST /v1/automations/{id}/pause` | Pause an automation |
| `smtpfast automations publish <id>` | `POST /v1/automations/{id}/publish` | Publish an automation |
| `smtpfast automations resume <id>` | `POST /v1/automations/{id}/resume` | Resume an automation |
| `smtpfast automations runs <id>` | `GET /v1/automations/{id}/runs` | List automation runs |
| `smtpfast automations send-step-test <id> <key>` | `POST /v1/automations/{id}/steps/{key}/test` | Send a test of an automation email step |
| `smtpfast automations start-run <id>` | `POST /v1/automations/{id}/runs` | Start an automation run |
| `smtpfast automations update <id>` | `PATCH /v1/automations/{id}` | Update an automation |

#### billing

The plan, usage against its limits, invoices, and Checkout and billing portal links

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast billing create-checkout` | `POST /v1/billing/checkout` | Get a link to start or change a plan |
| `smtpfast billing create-portal-session` | `POST /v1/billing/portal` | Get a link to the billing portal |
| `smtpfast billing get` | `GET /v1/billing` | Get the plan and usage |
| `smtpfast billing invoices` | `GET /v1/billing/invoices` | List invoices |

#### broadcasts

Create, test, schedule, cancel, and measure broadcast campaigns

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast broadcasts archive <id>` | `POST /v1/broadcasts/{id}/archive` | Archive a broadcast |
| `smtpfast broadcasts audience` | `GET /v1/broadcasts/audience` | Preview a broadcast audience |
| `smtpfast broadcasts cancel <id>` | `POST /v1/broadcasts/{id}/cancel` | Cancel a scheduled broadcast |
| `smtpfast broadcasts clicked-links <id>` | `GET /v1/broadcasts/{id}/clicked-links` | List clicked links |
| `smtpfast broadcasts create` | `POST /v1/broadcasts` | Create a broadcast draft |
| `smtpfast broadcasts delete <id>` | `DELETE /v1/broadcasts/{id}` | Delete a draft broadcast |
| `smtpfast broadcasts duplicate <id>` | `POST /v1/broadcasts/{id}/duplicate` | Duplicate broadcast |
| `smtpfast broadcasts get <id>` | `GET /v1/broadcasts/{id}` | Get broadcast details |
| `smtpfast broadcasts list` | `GET /v1/broadcasts` | List broadcasts |
| `smtpfast broadcasts recipients <id>` | `GET /v1/broadcasts/{id}/recipients` | List broadcast recipients |
| `smtpfast broadcasts send <id>` | `POST /v1/broadcasts/{id}/send` | Send or schedule a broadcast |
| `smtpfast broadcasts send-test <id>` | `POST /v1/broadcasts/{id}/test` | Send a test broadcast email |
| `smtpfast broadcasts unarchive <id>` | `POST /v1/broadcasts/{id}/unarchive` | Unarchive a broadcast |
| `smtpfast broadcasts update <id>` | `PATCH /v1/broadcasts/{id}` | Update a draft or scheduled broadcast |

#### cli

The device login behind smtpfast login and the emailed-code signup behind smtpfast signup

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast cli create-device-code` | `POST /v1/cli/device` | Start a CLI login |
| `smtpfast cli exchange-device-code` | `POST /v1/cli/token` | Collect the CLI login key |
| `smtpfast cli start-signup` | `POST /v1/cli/signup` | Start a signup from the CLI |
| `smtpfast cli verify-signup` | `POST /v1/cli/signup/verify` | Finish a CLI signup with the emailed code |

#### contact-properties

Declare custom contact properties

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast contact-properties create` | `POST /v1/contact-properties` | Declare a contact property |
| `smtpfast contact-properties delete <id>` | `DELETE /v1/contact-properties/{id}` | Delete a contact property |
| `smtpfast contact-properties get <id>` | `GET /v1/contact-properties/{id}` | Get a contact property |
| `smtpfast contact-properties list` | `GET /v1/contact-properties` | List contact properties |
| `smtpfast contact-properties update <id>` | `PATCH /v1/contact-properties/{id}` | Update a contact property default |

#### contacts

Manage subscribers, subscription status, and custom properties

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast contacts add-to-segment <id> <segment_id>` | `POST /v1/contacts/{id}/segments/{segment_id}` | Add a contact to a segment |
| `smtpfast contacts cancel-import <id>` | `POST /v1/contacts/imports/{id}/cancel` | Cancel a contact import |
| `smtpfast contacts create` | `POST /v1/contacts` | Create a contact |
| `smtpfast contacts delete <id>` | `DELETE /v1/contacts/{id}` | Delete a contact |
| `smtpfast contacts delete-many` | `DELETE /v1/contacts` | Delete contacts in bulk |
| `smtpfast contacts export` | `GET /v1/contacts/export` | Export contacts |
| `smtpfast contacts get <id>` | `GET /v1/contacts/{id}` | Retrieve a contact |
| `smtpfast contacts get-import <id>` | `GET /v1/contacts/imports/{id}` | Get a contact import |
| `smtpfast contacts imports` | `GET /v1/contacts/imports` | List contact imports |
| `smtpfast contacts list` | `GET /v1/contacts` | List contacts |
| `smtpfast contacts remove-from-segment <id> <segment_id>` | `DELETE /v1/contacts/{id}/segments/{segment_id}` | Remove a contact from a segment |
| `smtpfast contacts segments <id>` | `GET /v1/contacts/{id}/segments` | List a contact's segments |
| `smtpfast contacts topics <id>` | `GET /v1/contacts/{id}/topics` | List a contact's topics |
| `smtpfast contacts update <id>` | `PATCH /v1/contacts/{id}` | Update a contact |
| `smtpfast contacts update-topics <id>` | `PATCH /v1/contacts/{id}/topics` | Update a contact's topics |

#### dedicated-ips

Manage and verify sending domains, and the custom link domains under them

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast dedicated-ips list` | `GET /v1/dedicated-ips` | List dedicated IPs |

#### deliverability

Email sending analytics and metrics

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast deliverability create-placement-test` | `POST /v1/deliverability/placement-tests` | Run an inbox placement test |
| `smtpfast deliverability get` | `GET /v1/deliverability` | Get deliverability insights |
| `smtpfast deliverability get-placement-test <id>` | `GET /v1/deliverability/placement-tests/{id}` | Get an inbox placement test |
| `smtpfast deliverability placement-tests` | `GET /v1/deliverability/placement-tests` | List inbox placement tests |

#### dmarc

Manage and verify sending domains, and the custom link domains under them

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast dmarc create-domain` | `POST /v1/dmarc/domains` | Monitor a domain's DMARC reports |
| `smtpfast dmarc delete-domain <id>` | `DELETE /v1/dmarc/domains/{id}` | Stop monitoring a domain |
| `smtpfast dmarc domain-sources <id>` | `GET /v1/dmarc/domains/{id}/sources` | List who sends as a domain |
| `smtpfast dmarc domains` | `GET /v1/dmarc/domains` | List DMARC monitored domains |
| `smtpfast dmarc get-domain <id>` | `GET /v1/dmarc/domains/{id}` | Get a DMARC monitored domain |

#### domains

Manage and verify sending domains, and the custom link domains under them

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast domains add` | `POST /v1/domains` | Add a domain |
| `smtpfast domains claim` | `POST /v1/domains/claim` | Claim a domain held by another account |
| `smtpfast domains claim-record` | `GET /v1/domains/claim` | Get the claim record for a domain |
| `smtpfast domains create-forwarding-rule <id>` | `POST /v1/domains/{id}/forwarding-rules` | Create a forwarding rule |
| `smtpfast domains delete <id>` | `DELETE /v1/domains/{id}` | Delete a domain |
| `smtpfast domains delete-forwarding-rule <id> <rule_id>` | `DELETE /v1/domains/{id}/forwarding-rules/{rule_id}` | Delete a forwarding rule |
| `smtpfast domains forwarding-rules <id>` | `GET /v1/domains/{id}/forwarding-rules` | List forwarding rules |
| `smtpfast domains get <id>` | `GET /v1/domains/{id}` | Get domain details |
| `smtpfast domains get-forwarding-rule <id> <rule_id>` | `GET /v1/domains/{id}/forwarding-rules/{rule_id}` | Get a forwarding rule |
| `smtpfast domains list` | `GET /v1/domains` | List domains |
| `smtpfast domains resend-forwarding-confirmation <id> <rule_id>` | `POST /v1/domains/{id}/forwarding-rules/{rule_id}/resend-confirmation` | Resend forwarding confirmation links |
| `smtpfast domains start-cloudflare-connect <id>` | `POST /v1/domains/{id}/domain-connect/cloudflare` | Set up sending DNS on Cloudflare in one click |
| `smtpfast domains start-cloudflare-inbound-connect <id>` | `POST /v1/domains/{id}/domain-connect/cloudflare-inbound` | Set up receiving DNS on Cloudflare in one click |
| `smtpfast domains update-forwarding-rule <id> <rule_id>` | `PATCH /v1/domains/{id}/forwarding-rules/{rule_id}` | Update a forwarding rule |
| `smtpfast domains update-receiving <id>` | `PATCH /v1/domains/{id}` | Update domain settings |
| `smtpfast domains verify <id-or-name>` | `POST /v1/domains/{id}/verify` | Verify a domain, and optionally wait until its DNS records pass (hand-written) |

#### emails

Send and track transactional emails

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast emails cancel <id>` | `POST /v1/emails/{id}/cancel` | Cancel a scheduled email |
| `smtpfast emails clicked-links` | `GET /v1/emails/clicked-links` | List clicked links |
| `smtpfast emails estimate-validation` | `POST /v1/emails/validate/estimate` | Estimate the cost of a validation batch |
| `smtpfast emails get <id>` | `GET /v1/emails/{id}` | Get email details |
| `smtpfast emails list` | `GET /v1/emails` | List sent emails |
| `smtpfast emails metrics` | `GET /v1/emails/metrics` | Retrieve email metrics |
| `smtpfast emails review` | `POST /v1/emails/review` | Review an email before you send it |
| `smtpfast emails send` | `POST /v1/emails` | Send an email |
| `smtpfast emails send-batch` | `POST /v1/emails/batch` | Send a batch of emails |
| `smtpfast emails share <id>` | `POST /v1/emails/{id}/share` | Create a share link for a sent email |
| `smtpfast emails update <id>` | `PATCH /v1/emails/{id}` | Reschedule a scheduled email |
| `smtpfast emails validate` | `POST /v1/emails/validate` | Validate an email address |
| `smtpfast emails validate-batch` | `POST /v1/emails/validate/batch` | Validate up to 100 addresses |

#### events

Manage subscribers, subscription status, and custom properties

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast events create` | `POST /v1/events` | Send an event |
| `smtpfast events get <id>` | `GET /v1/events/{id}` | Get an event |
| `smtpfast events list` | `GET /v1/events` | List events |
| `smtpfast events send` | `POST /v1/events/send` | Send an event (Resend path) |

#### feedback

Product feedback from developers and agents

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast feedback submit` | `POST /v1/feedback` | Submit product feedback |

#### forms

Signup forms and pending double opt-in signups

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast forms approve-all-pending <id>` | `POST /v1/forms/{id}/pending/approve-all` | Approve all pending signups |
| `smtpfast forms approve-pending <id> <pendingId>` | `POST /v1/forms/{id}/pending/{pendingId}/approve` | Approve a pending signup |
| `smtpfast forms create` | `POST /v1/forms` | Create a signup form |
| `smtpfast forms delete <id>` | `DELETE /v1/forms/{id}` | Delete a signup form |
| `smtpfast forms get <id>` | `GET /v1/forms/{id}` | Retrieve a signup form |
| `smtpfast forms list` | `GET /v1/forms` | List signup forms |
| `smtpfast forms pending <id>` | `GET /v1/forms/{id}/pending` | List pending signups |
| `smtpfast forms preview-welcome-email <id>` | `POST /v1/forms/{id}/welcome-preview` | Preview a form's welcome email |
| `smtpfast forms remove-pending <id> <pendingId>` | `DELETE /v1/forms/{id}/pending/{pendingId}` | Remove a pending signup |
| `smtpfast forms submissions <id>` | `GET /v1/forms/{id}/submissions` | List form submissions |
| `smtpfast forms update <id>` | `PATCH /v1/forms/{id}` | Update a signup form |

#### inboxes

Addresses on your own domains organised as mailboxes: threads, labels, folders and drafts

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast inboxes create` | `POST /v1/inboxes` | Create an inbox |
| `smtpfast inboxes create-draft <inbox_id>` | `POST /v1/inboxes/{inbox_id}/drafts` | Create a draft |
| `smtpfast inboxes create-label <inbox_id>` | `POST /v1/inboxes/{inbox_id}/labels` | Create a label |
| `smtpfast inboxes create-thread-note <inbox_id> <thread_id>` | `POST /v1/inboxes/{inbox_id}/threads/{thread_id}/notes` | Add a thread note |
| `smtpfast inboxes delete <inbox_id>` | `DELETE /v1/inboxes/{inbox_id}` | Delete an inbox |
| `smtpfast inboxes delete-draft <inbox_id> <draft_id>` | `DELETE /v1/inboxes/{inbox_id}/drafts/{draft_id}` | Delete a draft |
| `smtpfast inboxes delete-label <inbox_id> <label_id>` | `DELETE /v1/inboxes/{inbox_id}/labels/{label_id}` | Delete a label |
| `smtpfast inboxes delete-thread <inbox_id> <thread_id>` | `DELETE /v1/inboxes/{inbox_id}/threads/{thread_id}` | Delete a thread |
| `smtpfast inboxes delete-thread-note <inbox_id> <thread_id> <note_id>` | `DELETE /v1/inboxes/{inbox_id}/threads/{thread_id}/notes/{note_id}` | Delete a thread note |
| `smtpfast inboxes drafts <inbox_id>` | `GET /v1/inboxes/{inbox_id}/drafts` | List drafts |
| `smtpfast inboxes forward-thread-email <inbox_id> <thread_id> <email_id>` | `POST /v1/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/forward` | Forward a thread email |
| `smtpfast inboxes get <inbox_id>` | `GET /v1/inboxes/{inbox_id}` | Retrieve an inbox |
| `smtpfast inboxes get-draft <inbox_id> <draft_id>` | `GET /v1/inboxes/{inbox_id}/drafts/{draft_id}` | Retrieve a draft |
| `smtpfast inboxes get-draft-attachment <inbox_id> <draft_id> <attachment_id>` | `GET /v1/inboxes/{inbox_id}/drafts/{draft_id}/attachments/{attachment_id}` | Retrieve a draft attachment |
| `smtpfast inboxes get-label <inbox_id> <label_id>` | `GET /v1/inboxes/{inbox_id}/labels/{label_id}` | Retrieve a label |
| `smtpfast inboxes get-thread <inbox_id> <thread_id>` | `GET /v1/inboxes/{inbox_id}/threads/{thread_id}` | Retrieve a thread |
| `smtpfast inboxes get-thread-email <inbox_id> <thread_id> <email_id>` | `GET /v1/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}` | Retrieve a thread email |
| `smtpfast inboxes labels <inbox_id>` | `GET /v1/inboxes/{inbox_id}/labels` | List labels |
| `smtpfast inboxes list` | `GET /v1/inboxes` | List inboxes |
| `smtpfast inboxes reply-to-thread-email <inbox_id> <thread_id> <email_id>` | `POST /v1/inboxes/{inbox_id}/threads/{thread_id}/emails/{email_id}/reply` | Reply to a thread email |
| `smtpfast inboxes send-draft <inbox_id> <draft_id>` | `POST /v1/inboxes/{inbox_id}/drafts/{draft_id}/send` | Send a draft |
| `smtpfast inboxes thread-emails <inbox_id> <thread_id>` | `GET /v1/inboxes/{inbox_id}/threads/{thread_id}/emails` | List thread emails |
| `smtpfast inboxes thread-notes <inbox_id> <thread_id>` | `GET /v1/inboxes/{inbox_id}/threads/{thread_id}/notes` | List thread notes |
| `smtpfast inboxes threads <inbox_id>` | `GET /v1/inboxes/{inbox_id}/threads` | List threads |
| `smtpfast inboxes update <inbox_id>` | `PATCH /v1/inboxes/{inbox_id}` | Update an inbox |
| `smtpfast inboxes update-draft <inbox_id> <draft_id>` | `PATCH /v1/inboxes/{inbox_id}/drafts/{draft_id}` | Update a draft |
| `smtpfast inboxes update-label <inbox_id> <label_id>` | `PATCH /v1/inboxes/{inbox_id}/labels/{label_id}` | Update a label |
| `smtpfast inboxes update-thread <inbox_id> <thread_id>` | `PATCH /v1/inboxes/{inbox_id}/threads/{thread_id}` | Update a thread |

#### link-domains

Manage and verify sending domains, and the custom link domains under them

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast link-domains create` | `POST /v1/link-domains` | Add a link domain |
| `smtpfast link-domains delete <id>` | `DELETE /v1/link-domains/{id}` | Delete a link domain |
| `smtpfast link-domains get <id>` | `GET /v1/link-domains/{id}` | Get a link domain |
| `smtpfast link-domains get-connect <id>` | `GET /v1/link-domains/{id}/domain-connect` | Check one-click DNS setup for a link domain |
| `smtpfast link-domains list` | `GET /v1/link-domains` | List link domains |
| `smtpfast link-domains refresh <id>` | `POST /v1/link-domains/{id}/refresh` | Refresh a link domain's status |
| `smtpfast link-domains start-connect <id>` | `POST /v1/link-domains/{id}/domain-connect` | Set up a link domain's DNS in one click |

#### logs

The event log behind the Logs page

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast logs get-request <id>` | `GET /v1/logs/requests/{id}` | Get an API request |
| `smtpfast logs list` | `GET /v1/logs` | List email events |
| `smtpfast logs request` | `GET /v1/logs/requests` | List API requests |

#### received

Inbound email: received messages and attachments

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast received attachments <id>` | `GET /v1/emails/receiving/{id}/attachments` | List attachments of a received email |
| `smtpfast received delete <id>` | `DELETE /v1/emails/receiving/{id}` | Delete a received email |
| `smtpfast received get <id>` | `GET /v1/emails/receiving/{id}` | Get a received email |
| `smtpfast received get-attachment <id> <attachment_id>` | `GET /v1/emails/receiving/{id}/attachments/{attachment_id}` | Get one attachment of a received email |
| `smtpfast received get-attachment-text <id> <attachment_id>` | `GET /v1/emails/receiving/{id}/attachments/{attachment_id}/text` | Get the text of an attachment |
| `smtpfast received list` | `GET /v1/emails/receiving` | List received emails |
| `smtpfast received mark` | `PATCH /v1/emails/receiving` | Mark received emails read or unread |
| `smtpfast received reply <id>` | `POST /v1/emails/receiving/{id}/reply` | Reply to a received email |
| `smtpfast received update <id>` | `PATCH /v1/emails/receiving/{id}` | Mark a received email read or unread |

#### reports

Email sending analytics and metrics

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast reports deliverability` | `GET /v1/reports/deliverability` | Get the monthly deliverability report |

#### security-checks

Members and invitations

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast security-checks get` | `GET /v1/security-checks` | Get security checks |
| `smtpfast security-checks run` | `POST /v1/security-checks/run` | Run security checks |

#### segments

Group contacts into segments

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast segments contacts <id>` | `GET /v1/segments/{id}/contacts` | List contacts in a segment |
| `smtpfast segments create` | `POST /v1/segments` | Create a segment |
| `smtpfast segments delete <id>` | `DELETE /v1/segments/{id}` | Delete a segment |
| `smtpfast segments get <id>` | `GET /v1/segments/{id}` | Retrieve a segment |
| `smtpfast segments list` | `GET /v1/segments` | List segments |
| `smtpfast segments preview` | `POST /v1/segments/preview` | Preview segment rules |
| `smtpfast segments refresh <id>` | `POST /v1/segments/{id}/refresh` | Refresh a dynamic segment |
| `smtpfast segments update <id>` | `PATCH /v1/segments/{id}` | Update a segment |

#### suppressions

Addresses that SMTPfast will not send to

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast suppressions add-batch` | `POST /v1/suppressions/batch/add` | Suppress addresses in bulk |
| `smtpfast suppressions create` | `POST /v1/suppressions` | Create a manual suppression |
| `smtpfast suppressions delete <id>` | `DELETE /v1/suppressions/{id}` | Delete a suppression |
| `smtpfast suppressions get <id>` | `GET /v1/suppressions/{id}` | Retrieve a suppression |
| `smtpfast suppressions list` | `GET /v1/suppressions` | List suppressions |
| `smtpfast suppressions remove-batch` | `POST /v1/suppressions/batch/remove` | Remove suppressions in bulk |

#### team

Members and invitations

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast team create-invite` | `POST /v1/team/invites` | Invite someone to the team |
| `smtpfast team get-invite <id>` | `GET /v1/team/invites/{id}` | Retrieve a pending invitation |
| `smtpfast team invites` | `GET /v1/team/invites` | List pending invitations |
| `smtpfast team members` | `GET /v1/team/members` | List team members |
| `smtpfast team remove-member <id>` | `DELETE /v1/team/members/{id}` | Remove a member |
| `smtpfast team revoke-invite <id>` | `DELETE /v1/team/invites/{id}` | Revoke an invitation |
| `smtpfast team update-member <id>` | `PATCH /v1/team/members/{id}` | Change a member's role or billing access |

#### template-folders

Reusable emails with variables, Resend-compatible: draft, publish, then send by id or alias

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast template-folders create` | `POST /v1/template-folders` | Create a template folder |
| `smtpfast template-folders delete <id>` | `DELETE /v1/template-folders/{id}` | Remove a template folder |
| `smtpfast template-folders get <id>` | `GET /v1/template-folders/{id}` | Get a template folder |
| `smtpfast template-folders list` | `GET /v1/template-folders` | List template folders |
| `smtpfast template-folders update <id>` | `PATCH /v1/template-folders/{id}` | Rename a template folder |

#### templates

Reusable emails with variables, Resend-compatible: draft, publish, then send by id or alias

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast templates create` | `POST /v1/templates` | Create a template |
| `smtpfast templates delete <id>` | `DELETE /v1/templates/{id}` | Delete a template |
| `smtpfast templates duplicate <id>` | `POST /v1/templates/{id}/duplicate` | Duplicate a template |
| `smtpfast templates get <id>` | `GET /v1/templates/{id}` | Get a template |
| `smtpfast templates list` | `GET /v1/templates` | List templates |
| `smtpfast templates publish <id>` | `POST /v1/templates/{id}/publish` | Publish a template |
| `smtpfast templates update <id>` | `PATCH /v1/templates/{id}` | Update a template |

#### topics

Manage subscribers, subscription status, and custom properties

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast topics create` | `POST /v1/topics` | Create a topic |
| `smtpfast topics delete <id>` | `DELETE /v1/topics/{id}` | Delete a topic |
| `smtpfast topics get <id>` | `GET /v1/topics/{id}` | Retrieve a topic |
| `smtpfast topics list` | `GET /v1/topics` | List topics |
| `smtpfast topics update <id>` | `PATCH /v1/topics/{id}` | Update a topic |

#### webhooks

Configure webhook endpoints for delivery events

| Command | API | What it does |
| --- | --- | --- |
| `smtpfast webhooks create` | `POST /v1/webhooks` | Create webhook |
| `smtpfast webhooks delete <id>` | `DELETE /v1/webhooks/{id}` | Delete webhook |
| `smtpfast webhooks deliveries <id>` | `GET /v1/webhooks/{id}/deliveries` | List webhook deliveries |
| `smtpfast webhooks event-attempts <id> <event_id>` | `GET /v1/webhooks/{id}/events/{event_id}/attempts` | List the attempts of a webhook event |
| `smtpfast webhooks events <id>` | `GET /v1/webhooks/{id}/events` | List webhook events |
| `smtpfast webhooks get <id>` | `GET /v1/webhooks/{id}` | Get webhook |
| `smtpfast webhooks get-delivery <id> <delivery_id>` | `GET /v1/webhooks/{id}/deliveries/{delivery_id}` | Get a webhook delivery |
| `smtpfast webhooks get-event <id> <event_id>` | `GET /v1/webhooks/{id}/events/{event_id}` | Retrieve a webhook event |
| `smtpfast webhooks list` | `GET /v1/webhooks` | List webhooks |
| `smtpfast webhooks replace <id>` | `PUT /v1/webhooks/{id}` | Update webhook |
| `smtpfast webhooks replay-event <id> <event_id>` | `POST /v1/webhooks/{id}/events/{event_id}/replay` | Replay a webhook event |
| `smtpfast webhooks retry-delivery <id> <delivery_id>` | `POST /v1/webhooks/{id}/deliveries/{delivery_id}/retry` | Retry a webhook delivery |
| `smtpfast webhooks rotate-signing-secret <id>` | `POST /v1/webhooks/{id}/signing-secret/rotate` | Rotate a webhook signing secret |
| `smtpfast webhooks test <id>` | `POST /v1/webhooks/{id}/test` | Test webhook |
| `smtpfast webhooks update <id>` | `PATCH /v1/webhooks/{id}` | Update webhook |
<!-- END COMMAND REFERENCE -->

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Success |
| 1 | The API returned an error, the network failed, or `domains verify --wait` timed out |
| 2 | Usage or setup error: unknown command or flag, missing argument, invalid JSON, no API key |
| 130 | Stopped with Ctrl-C. `logs tail` exits with 0 instead, since Ctrl-C is how it ends. |

## Environment variables

| Variable | What it does |
| --- | --- |
| `SMTPFAST_API_KEY` | API key. Takes precedence over the stored profile. |
| `SMTPFAST_BASE_URL` | API base URL. Default `https://smtpfa.st/api`. |
| `SMTPFAST_PROFILE` | Profile to use. |
| `SMTPFAST_NO_UPDATE_CHECK` | Set to `1` to turn off the background spec refresh. |
| `SMTPFAST_SPEC_URL` | Where the background refresh gets the spec. Default `<base URL>/v1/openapi.json`. |
| `SMTPFAST_DEBUG` | Set to `1` to print each HTTP request to stderr, like `--debug`. |
| `NO_COLOR` | Turns colors off. |
| `XDG_CONFIG_HOME` | Moves the config directory. Default `~/.config/smtpfast`. |

## Contributing

You need [bun](https://bun.sh) 1.3 or later.

```sh
bun install
bun test                         # the full suite; it never touches the network
bun run typecheck
bun src/cli.ts --help            # run from source
npm run build                    # plain JavaScript in dist/ for Node
bun scripts/generate.ts          # regenerate after changing spec/openapi.json or the naming rules
bun scripts/build-binaries.ts    # standalone binaries in dist-bin/
```

Do not edit `src/generated/manifest.json` or the command reference above by hand. Change `spec/openapi.json`, the naming rules in `src/spec/naming.ts`, or a hand-written command in `src/commands/`, then run the generator. Bug reports and pull requests are welcome at <https://github.com/smtpfast/smtpfast-cli>.

## License

MIT. See [LICENSE](LICENSE).
