# Technical documentation

The React modernization follows the original ASP.NET Web Forms project rather than introducing a different product.

| Original page | React workspace |
|---|---|
| Default.aspx / Home.aspx | Role selection and welcome |
| Publication.aspx / Addbranch.aspx | Add publication / Add branch |
| Addbook.aspx / bookreport.aspx | Add book / Book report |
| AddStudent.aspx / Studenteport.aspx | Add student / Student report |
| BookIssue.aspx / Issuereport.aspx | Issue book / Issue report |
| BookReturn.aspx / Panalty.aspx | Return book / Penalty |
| Student/MyAccount.aspx | My account |
| Student/MyBook.aspx / MyPanalty.aspx | My report / Penalty report |
| Student/bookreport.aspx | Book report |

JavaScript domain operations in `src/library.mjs` validate inputs and update the books, publications, branches, students and loans collection. React renders the appropriate navigation and state. Available copies are total quantity minus outstanding loans. A late loan requires a recorded penalty or waiver before return; overdue duration is calculated from full dates instead of comparing day-of-month values.

The browser-only demo does not connect to the original C# backend. A production deployment would require an authenticated API, database transactions, server-side authorization, password handling and audit records.
