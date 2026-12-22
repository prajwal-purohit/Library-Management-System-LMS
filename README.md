# LibraryDesk — Library Management System

**A modern library management application for managing collections, readers and everyday circulation.**

[Live application](https://prajwal-lms.vercel.app/) · [Architecture & design](docs/README.md) · [Original internship project](legacy/README.md)

LibraryDesk is a rebuilt edition of a library management system originally developed during my 2025 internship at DRDO. The original C# / ASP.NET Web Forms and SQL Server implementation is preserved in the `legacy/` directory and the `legacy-drdo-2025` branch. This independent portfolio edition is not an official DRDO product.

## What you can do

| Workspace | Capabilities |
| --- | --- |
| Overview | Monitor collection size, available copies, active and overdue loans, and recent activity. |
| Catalogue | Search and filter titles, add and edit books, track inventory, and archive titles. |
| Members | Register, search, edit and archive demo members. |
| Circulation | Issue and return books, filter loan history, identify overdue items and export CSV reports. |
| Reader portal | Explore a demo member's borrowing history and the available collection. |

The interface supports light and AMOLED-style dark themes, responsive layouts, keyboard-accessible controls and persistent local demo state.

## Engineering highlights

- Separates pure domain logic from the React presentation layer.
- Enforces stock availability, duplicate-loan prevention, a three-book borrowing limit and valid due dates.
- Prevents archival of books or members with active loans and invalid inventory adjustments.
- Includes automated tests for inventory, circulation and validation rules.
- Supports direct, shareable routes on Vercel without hash fragments.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, JavaScript, CSS, Lucide icons |
| Build | Vite, npm |
| State and persistence | React state, browser localStorage |
| Testing | Node.js built-in test runner |
| Hosting | Vercel |
| Historical implementation | C#, ASP.NET Web Forms (.NET Framework), SQL Server |

## Repository structure

```text
.
├── src/
│   ├── main.jsx          # Application views and interactions
│   ├── library.mjs       # Domain rules, seed data and inventory logic
│   └── styles.css        # Responsive layout and themes
├── tests/
│   └── library.test.mjs  # Automated domain tests
├── docs/
│   └── README.md         # Architecture and production roadmap
├── legacy/              # Original 2025 internship implementation
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── vercel.json
```

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
git clone https://github.com/prajwal-purohit/Library-Management-System-LMS.git
cd Library-Management-System-LMS
npm ci
npm run dev
```

Open the local URL printed by Vite.

```bash
npm test       # Run domain tests
npm run build  # Create the production bundle in dist/
npm run preview
```

## Deployment

Vercel builds this project with `npm run build` and serves the `dist/` directory. No secrets, external database, or API keys are needed for the demo. See `vercel.json` for route handling.

## Demo limitations

All sample members and circulation records are fictional. Browser storage is local to each device/browser and is neither synchronized nor a secure database. The reader portal demonstrates a role-specific experience, not authentication or permission enforcement. Do not enter real personal or institutional data. For a real deployment, use a server-side API, database, authentication and access controls.

## Author

**Prajwal Purohit** — [GitHub profile](https://github.com/prajwal-purohit)

Built to demonstrate practical application development, data modelling, validation, and a complete deployable user experience.
