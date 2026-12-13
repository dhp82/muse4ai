<div align="center">

<img src="docs/assets/2.0/banner.en.jpg" alt="Muse4AI — One founder. An entire AI workforce." width="100%" />

# Muse4AI

### One founder. An entire AI workforce.

Muse4AI is a free, open-source desktop app that turns each of your Muse accounts into a named AI employee with its own identity, memory and skills — and lets Claude, ChatGPT, Cursor or any MCP or REST agent brief and manage them.

[**Website**](https://muse4ai.andrewbabo.com) ·
[**AI workforce**](https://muse4ai.andrewbabo.com/workforce) ·
[**Download**](https://muse4ai.andrewbabo.com/download) ·
[**Guide**](https://muse4ai.andrewbabo.com/docs) ·
[**For agents**](https://muse4ai.andrewbabo.com/agents) ·
[Changelog](CHANGELOG.md) ·
[Tiếng Việt](docs/README-vi.md)

![license MIT](https://img.shields.io/badge/license-MIT-2D664D?style=flat-square)
![version 2.1.0-beta.2 · public beta](https://img.shields.io/badge/version-2.1.0--beta.2%20%C2%B7%20public%20beta-B4762B?style=flat-square)
![Windows 10 / 11](https://img.shields.io/badge/Windows-10%20%2F%2011-1A50D7?style=flat-square)
![Linux x64 experimental](https://img.shields.io/badge/Linux%20x64-experimental-5F5A52?style=flat-square)
![tests 1,243](https://img.shields.io/badge/tests-1%2C243-2D664D?style=flat-square)

</div>

> Muse4AI 2.0 is in public beta. Windows is tested with real Muse; the Linux build is experimental. Independent research project, not affiliated with Meta or Muse. It works with your own Muse account, and following Muse's terms is your responsibility. Not for commercial use.

## One task, start to finish

<img src="docs/assets/2.0/demo-assign-task.en.gif" alt="Four real screenshots of Muse4AI: the team, assigning a task to Scriptwriter, the task list with codes, the answer inside the task" width="100%" />

You brief an employee by name, in plain words. The work becomes a task with a code such as `V-0012`; the employee answers with its own identity, memory and skills, and the answer and its files are saved with the task on your computer.

## Quick start

1. **Install.** Windows 10 / 11: run the installer from the [download page](https://muse4ai.andrewbabo.com/download). It is not code-signed yet, so choose **More info → Run anyway** (the page lists the SHA-256). Linux x64, experimental: the `.tar.gz` on the same page — [Install on Linux](https://muse4ai.andrewbabo.com/docs/install-linux).
2. **Add a Muse account.** Open **Accounts → Add account** and sign in to Muse in the window that opens. [Step by step](https://muse4ai.andrewbabo.com/docs/add-muse-account).
3. **Create an employee.** Open **Employees → Create employee**, pick that account and a handle such as `@scriptwriter`. [Muse employees](https://muse4ai.andrewbabo.com/docs/employees).
4. **Connect your agent.** Open **Settings → API & agent**. Point an MCP agent at the address below and approve it with the 6-digit code it shows, or create an API key (`msk_…`). [Setup for each agent](https://muse4ai.andrewbabo.com/agents).

```json
{
  "mcpServers": {
    "muse4ai": {
      "url": "http://127.0.0.1:47821/mcp"
    }
  }
}
```

5. **Assign the first task.**

```bash
# from a terminal or a script
muse4ai login
muse4ai assign scriptwriter "Write three opening lines for the launch video" --request-id launch-01 --wait
```

```text
# or in plain words, to an agent connected over MCP
Ask @scriptwriter for three opening lines for the launch video, wait for the answer, then show it to me with the task code.
```

## What is a Muse4AI employee?

A Muse4AI employee is a lasting profile — identity, soul, memory and skills, kept as files you can read and edit — that works on one of your Muse accounts at a time. It is not a separately trained AI model: Muse does the thinking under that account. Muse4AI keeps the profile, gives every piece of work a task code and backs it all up on your computer.

<img src="docs/assets/2.0/employee-profile.en.jpg" alt="What an employee's profile holds: Soul, Identity, Memory, Skills and Backups" width="100%" />

| Part | Lives in | What it is |
| --- | --- | --- |
| Identity | `IDENTITY.md` | Who it is and the job you gave it |
| Soul | `SOUL.md` | How it speaks and what it cares about |
| Memory | `MEMORY.md` · `memory/` | What it has learned about you and your work |
| Skills | `skills/` | How-tos you add, reused on every task |
| Backups | your computer | The 30 latest snapshots; restore any or export a ZIP |

One employee uses one Muse account at a time, and one account works for at most one employee. Your team is as large as the Muse accounts you own.

## Change the account. Keep the employee.

An AI employee should not disappear because one account did. Switching moves the profile to another Muse account of yours in 7 steps: back up, read the target, plan, write, read back and compare, attach, record. If any step fails, the employee stays where it was and you can retry or undo.

<img src="docs/assets/2.0/keep-the-employee.en.jpg" alt="A Muse4AI mascot carrying its notebooks across a small bridge from one little house to another" width="100%" />

| ✅ Goes with the employee | ➖ Stays with the old account |
| --- | --- |
| Identity, Soul and the other home files | Old Muse conversations — a follow-up starts a new conversation with a short summary |
| Memory — MEMORY.md and everything under memory/ | The sign-in and the account's connections to other services |
| The skills you added | The account's own settings files — backed up, never written to another account |
| Its handle, task codes and task history in Muse4AI | The usage limit — every Muse account keeps its own, set by Muse |
| Every backup already on your computer |  |

<img src="docs/assets/2.0/demo-switch-account.en.gif" alt="Three real screenshots: Scriptwriter on Account A, the switch dialog with its preview, the same employee on Account B with the change in its history" width="100%" />

> Switching accounts adds no usage and is not a way around Muse's limits. Use only accounts that are yours, and follow Muse's terms.

[How switching works, step by step →](https://muse4ai.andrewbabo.com/docs/switch-account)

## How it fits together

<img src="docs/assets/2.0/one-person-company.en.jpg" alt="You ask your agent in plain words; the agent reaches Muse4AI on your computer over MCP, REST or the command line; Muse4AI briefs each employee on its own Muse account; results come back with a task code" width="100%" />

```text
  You ──▶ your agent (Claude · ChatGPT · Cursor · Codex · n8n · a script)
                 │   MCP · REST · CLI          asks in plain words
                 ▼
        ┌───────────────────────────┐   profiles, tasks, backups, library,
        │  Muse4AI on your computer │   keys and history stay on your disk
        └───────────────────────────┘
           │            │            │      one employee ↔ one of your Muse accounts
     @scriptwriter   @designer   @researcher
           └────────────┴────────────┘
                 ▼
               Muse  (does the thinking, under each account's own limit)
```

Nothing is relayed through a server we run, and there is no Muse4AI account and no telemetry — the only call to our site checks for a new version. The app talks to Muse from your machine with your own signed-in session and keeps its data in `%APPDATA%\MuseStudio` (Windows) or `~/.config/MuseStudio` (Linux). Muse, and the company behind your agent, still process what you send them.

## What your agent can do

Every agent gets its own key or its own connection, and you choose what it may do. A key that only assigns tasks sees just the tasks it assigned.

Three ways in: [MCP](https://muse4ai.andrewbabo.com/docs/mcp-tools) with 33 tools, [REST](https://muse4ai.andrewbabo.com/docs/employee-api) under `/v1` with an OpenAPI file, and the [`muse4ai` command line](https://muse4ai.andrewbabo.com/docs/cli) with 19 commands.

Permissions build on each other: `read` (See status only) → `generate` (Create and cancel) → `staff` (Manage employees). Give `staff` only to tools you trust as yourself.

| To do this | MCP | REST | `muse4ai` |
| --- | --- | --- | --- |
| See the team | `employee_list` | `GET /v1/employees` | `employees` |
| Assign a task | `task_create` | `POST /v1/tasks` | `assign` |
| Wait for the answer | `task_wait` | `GET /v1/tasks/{code}/wait` | `wait` |
| Send a follow-up | `task_reply` | `POST /v1/tasks/{code}/messages` | `reply` |
| Switch the account | `employee_set_account` | `POST /v1/employees/{ref}/account` | `swap` |
| Make a picture or video | `muse_generate` | `POST /v1/jobs` | — |

For machines: `GET /v1/openapi.json` on the running app, [llms.txt](https://muse4ai.andrewbabo.com/llms.txt) and the Skill in `agent-kit/`.

The [Telegram bot](desktop/telegram/README.md) uses the local REST API to carry on private conversations and send back answers, images, videos, or employee task results.

## Teams you can build

<img src="docs/assets/2.0/teams.en.jpg" alt="Five example teams — marketing, sales, engineering, creative studio, research and operations — and a card for a team of your own" width="100%" />

A department here is simply how you name and group your employees — Muse4AI has no built-in org chart, and employees do not hand work to each other. Your agent, or you, is the manager.

| Team | Example roles |
| --- | --- |
| AI marketing department | `@strategist` `@social-writer` `@seo` |
| AI sales department | `@lead-research` `@outreach` `@sales-report` |
| AI engineering department | `@architect` `@qa` `@docs-writer` |
| AI creative studio | `@creative-director` `@storyboard` `@scriptwriter` |
| AI research & operations department | `@research-analyst` `@ops-assistant` `@knowledge` |

[The AI workforce page](https://muse4ai.andrewbabo.com/workforce) has a brief for each team and what it needs from outside Muse4AI; see also [18 use cases](https://muse4ai.andrewbabo.com/use-cases).

## Everything from 1.0 is still here

2.0 adds a team on top of 1.0 and replaces nothing: Studio, the Queue, Batches, the Library on your disk, longer videos (up to 6 steps, about 60 seconds per chain), several Muse accounts with a proxy each, remote access through your own tunnel or domain, and `muse_generate` and `muse_chat` for agents. [All features →](https://muse4ai.andrewbabo.com/features)

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="content/shots/employees-team.en@1x.webp" alt="Employees — the team, each account, what it is doing, the last backup." width="100%" /></td>
    <td width="50%"><img src="content/shots/employee-page.en@1x.webp" alt="An employee — Identity, Soul, Memory and skills you can open and edit." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Employees</b> — the team, each account, what it is doing, the last backup.</td>
    <td align="center"><b>An employee</b> — Identity, Soul, Memory and skills you can open and edit.</td>
  </tr>
  <tr>
    <td width="50%"><img src="content/shots/task-detail.en@1x.webp" alt="A task — the request, the answer, the files, a follow-up box." width="100%" /></td>
    <td width="50%"><img src="content/shots/settings-api-staff.en@1x.webp" alt="API &amp; agent — one key per agent, with the permission you choose." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>A task</b> — the request, the answer, the files, a follow-up box.</td>
    <td align="center"><b>API &amp; agent</b> — one key per agent, with the permission you choose.</td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="content/shots/studio-video.en@1x.webp" alt="Studio — write the prompt, attach references, run." width="100%" /></td>
    <td width="50%"><img src="content/shots/queue-list.en@1x.webp" alt="Queue — live status, thumbnails, quick preview." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Studio</b> — write the prompt, attach references, run.</td>
    <td align="center"><b>Queue</b> — live status, thumbnails, quick preview.</td>
  </tr>
  <tr>
    <td width="50%"><img src="content/shots/library-grid.en@1x.webp" alt="Library — everything you made, on your disk." width="100%" /></td>
    <td width="50%"><img src="content/shots/batch-list.en@1x.webp" alt="Batches — many prompts in one go." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Library</b> — everything you made, on your disk.</td>
    <td align="center"><b>Batches</b> — many prompts in one go.</td>
  </tr>
</table>

## What we measured

Results of our own tests, with the conditions. They describe one run each, not a promise about your accounts.

| | What | Conditions |
| --- | --- | --- |
| **20** | tasks at once for one employee | On real Muse, one employee on one account: 20 of 20 finished after 31 seconds, with no answers mixed up (07/12/2026). |
| **96–190 s** | to move an employee to another account | Two real account changes: 96 seconds with “Clean, then load”, 190 seconds with “Load on top”. The employee then answered who it was on the new account. |

## Limits, privacy and safety

- Every turn of a task is one Muse answer and counts against that account's usage limit. Muse4AI changes no limit.
- The app works while your computer is on and the app is open. Schedules and hand-offs between employees are your agent's job.
- Answers are shown as Muse wrote them. Muse4AI does not check facts — verify anything that matters before you use it.
- It drives *your* signed-in Muse session and can break when Muse changes its site.

## Roadmap

Intentions, not promises; no dates.

- Sign-in to the real Muse tested on Linux, so that build can leave “experimental”.
- A code-signed Windows installer.
- A macOS build, once it can be tested on a real Mac.

## Build it yourself

```bash
cd desktop            # Node.js 22+, no native modules
npm install
npm test              # 1,243 tests
npm run build && npm start
npm run package:win   # Windows ZIP + installer inputs
npm run package:linux # Linux x64 tar.gz (experimental)
```

On every push and every Monday, GitHub Actions re-runs the tests, a type check and dependency and secret scans, and checks the announced installer against its published SHA-256.

## Community

Bugs and ideas: [open an issue](https://github.com/andrew-babo/muse4ai/issues/new/choose) in English or Vietnamese. To help: [CONTRIBUTING.md](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md). Security reports, privately: [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 Andrew Babo. Third-party notices: `desktop/LICENSES/`. “Meta” and “Muse” are trademarks of their owners. Mascots are AI-generated illustrations; screenshots are the real app with test data — [sources](docs/assets/2.0/README.md).
