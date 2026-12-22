# Architecture and engineering notes

## Workflow

React views render the current library state and dispatch domain operations from `src/library.mjs`. Domain functions return updated state or throw validation errors. React persists the state in browser storage and recalculates dashboard metrics from books, members and loans.

| Entity | Responsibility |
| --- | --- |
| Book | Title, author, category, total copies and archive state |
| Member | Name, membership code, department and archive state |
| Loan | Book/member identifiers, issue and due dates, return date and display snapshots |

Available stock is derived from total copies minus active loans. Returned loans remain in history. Overdue status is calculated from calendar dates. Records with active obligations cannot be archived, and member codes must be unique.

## Route map

- `/` — overview
- `/catalog` — catalogue
- `/members` — member records
- `/loans` — circulation
- `/reader` — reader portal

Vercel rewrites the named client-side routes to the app shell. All UI state and sample data persist per browser; reset demo data restores the seed.

## Tests

`npm test` covers seed consistency, issue and return, duplicate and maximum borrowing rules, insufficient stock, date and archive validation, unique membership codes, overdue calculations and inventory-edit validation.

## Production roadmap

The static demo intentionally does not handle confidential data or grant real user identities. A production system should implement:

1. An ASP.NET Core Web API with server-side validation and transaction boundaries.
2. SQL Server or PostgreSQL with relational constraints, indexes and migrations.
3. Authentication, role-based authorization and secure audit logs.
4. Integration tests for concurrent inventory updates, accessibility and deployment.
5. Institutional privacy, retention, backup and recovery procedures.

The original 2025 C# / ASP.NET Web Forms project is preserved in `legacy/` for historical context.
