# Library Management System (LMS)

[**Live demo**](https://prajwal-lms.vercel.app/) · [Original C# implementation](legacy/README.md) · [Technical documentation](docs/README.md)

A React modernization of my original 2025 internship project at DRDO. The original ASP.NET Web Forms navigation, library image, and librarian/student workflows form the basis of this edition. The project is an independent portfolio demonstration, not an official institutional product.

## Features

**Librarian** — add publications, books, academic branches and students; search book and student reports; issue and return books; view issue history and record or waive overdue penalties.

**Student** — view and edit demo account details, see borrowed and returned books, view penalty history, and search the book report.

## Implementation

- Dedicated HTML entry page, CSS stylesheet, React components and JavaScript business rules.
- Responsive blue-accent interface, light/dark themes and reduced-motion support.
- Original library photograph reused from the historical repository.
- Stock and date calculations, duplicate loan checks, and form validation.
- Eight automated domain tests.
- Vite production build on Vercel.

## Repository

```text
src/                  React UI, CSS and JavaScript domain logic
public/img/           Original library photograph
tests/                Domain tests
docs/                 Technical documentation
legacy/               Original C# / ASP.NET Web Forms and SQL Server files
index.html            Dedicated HTML entry point
vite.config.js        Build configuration
vercel.json           Deployment configuration
```

## Run locally

Requires Node.js 22 or newer.

```bash
npm ci
npm test
npm run build
npm run dev
```

## Deployment

The live demo is hosted on Vercel and built from this repository using `npm run build` (Vite preset, `dist` output directory). No environment variables, Python runtime or SQL Server connection are needed for the browser-based demo. Use `npm run preview` to check the production build locally.

## Demo limitations

The public demo uses fictional records stored in each browser. Librarian/student selection is a demonstration only, not production authentication. No password storage, payment processing, live SQL Server, or shared database is provided. Do not enter real personal data. Penalties are recorded locally and no money is collected.

The original source is preserved unchanged in the `legacy/` folder and `legacy-drdo-2025` branch.

**Author:** [Prajwal Purohit](https://github.com/prajwal-purohit)
**Contributor:** [Krushna Chandra Sahoo](https://github.com/Krushna292)
