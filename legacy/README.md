# Library Management System (LMS)

![C#](https://img.shields.io/badge/C%23-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![ASP.NET](https://img.shields.io/badge/ASP.NET-Web_Forms-512BD4?style=for-the-badge)
![.NET Framework](https://img.shields.io/badge/.NET_Framework-4.8.1-512BD4?style=for-the-badge)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## Overview

The **Library Management System (LMS)** is a web-based application designed to automate and simplify library operations in educational institutions.

Developed using **C#, ASP.NET Web Forms, .NET Framework 4.8.1, and Microsoft SQL Server**, the system provides separate interfaces for administrators and students to manage books, student records, book borrowing, returns, penalties, and library reports.

The application aims to reduce manual paperwork, improve record management, and streamline day-to-day library operations.

## Objectives

- Automate traditional library management processes.
- Maintain centralized book and student records.
- Simplify book issuance and return operations.
- Track book availability and inventory.
- Manage overdue books and penalty records.
- Provide separate administrator and student interfaces.
- Generate library reports for efficient management.

## Features

### Administrator Module

- Administrator login and authentication.
- Register and manage student records.
- Add books with detailed information and cover images.
- Manage academic branches and departments.
- Manage book publications.
- Issue books to registered students.
- Process book returns.
- Track available and borrowed book quantities.
- Manage and record overdue penalties.
- View book, student, and book issuance reports.
- Filter records by branch and publication.
- Search student records by name.

### Student Module

- Student login and authentication.
- Browse the library book catalogue.
- View detailed book information.
- Filter books by branch and publication.
- View currently borrowed books.
- View previously returned books.
- View penalty records.
- View and update personal account information.
- Change account password.

### Book Circulation Management

- Check book availability before issuance.
- Specify the borrowing duration.
- Prevent students from borrowing multiple copies of the same book.
- Limit borrowing to three books per student under the implemented borrowing rules.
- Update book inventory during issuance and return.
- Record overdue penalties and penalty payments.

## Technology Stack

| Category | Technology |
| --- | --- |
| Programming Language | C# |
| Web Framework | ASP.NET Web Forms |
| Runtime | .NET Framework 4.8.1 |
| Frontend | HTML, CSS, ASP.NET Server Controls |
| Database | Microsoft SQL Server |
| Database Language | T-SQL |
| Data Access | ADO.NET |
| Data Access Components | Typed DataSets and TableAdapters |
| Database Operations | Stored Procedures |
| Authentication | Session-Based Authentication |
| Development Environment | Microsoft Visual Studio |
| Database Management | SQL Server Management Studio (SSMS) |
| Version Control | Git and GitHub |

## System Architecture

The application follows a layered structure that separates the user interface, application logic, data access, and database operations.

```text
+---------------------------------------+
|           Presentation Layer          |
|       ASP.NET Web Forms, HTML, CSS    |
+-------------------+-------------------+
                    |
                    v
+---------------------------------------+
|            Application Logic          |
|             C# Code-Behind            |
+-------------------+-------------------+
                    |
                    v
+---------------------------------------+
|             Data Access Layer         |
|    ADO.NET, DataSets, TableAdapters    |
+-------------------+-------------------+
                    |
                    v
+---------------------------------------+
|                Database               |
|     SQL Server, Stored Procedures     |
+---------------------------------------+
```

### Presentation Layer

Provides the administrator and student interfaces using ASP.NET Web Forms, HTML, CSS, master pages, and server controls.

### Application Logic

Handles authentication, book management, student management, borrowing rules, book returns, and penalty processing using C# code-behind files.

### Data Access Layer

Uses ADO.NET Typed DataSets and TableAdapters to communicate with the SQL Server database.

### Database Layer

Stores and manages application data using relational database tables and T-SQL stored procedures.

## Project Structure

```text
Library-Management-System-LMS/
│
├── Library-Database/
│   ├── modify LibrarySP.txt
│   └── modify LibraryTable.txt
│
├── Library-System/
│   │
│   ├── App_Code/
│   │   ├── DS_ADMIN.xsd
│   │   ├── DS_BOOK.xsd
│   │   ├── DS_BRANCH.xsd
│   │   ├── DS_PANALTY.xsd
│   │   ├── DS_PUBLICATION.xsd
│   │   ├── DS_RENT.xsd
│   │   └── DS_STUDENT.xsd
│   │
│   ├── Book/
│   ├── img/
│   │
│   ├── Student/
│   │   ├── Default.aspx
│   │   ├── MasterPage.master
│   │   ├── MyAccount.aspx
│   │   ├── MyBook.aspx
│   │   ├── MyPanalty.aspx
│   │   ├── bookreport.aspx
│   │   └── StyleSheet.css
│   │
│   ├── AddStudent.aspx
│   ├── Addbook.aspx
│   ├── Addbranch.aspx
│   ├── BookIssue.aspx
│   ├── BookReturn.aspx
│   ├── Default.aspx
│   ├── Home.aspx
│   ├── Issuereport.aspx
│   ├── MasterPage.master
│   ├── Panalty.aspx
│   ├── Publication.aspx
│   ├── Studenteport.aspx
│   ├── bookreport.aspx
│   ├── StyleSheet.css
│   └── web.config
│
└── README.md
```

> The directory structure above is simplified. Associated C# code-behind files and DataSet support files are also included in the repository.

## Database Design

The application uses a Microsoft SQL Server database named `LibrarySystem`.

### Database Tables

| Table | Description |
| --- | --- |
| `AdminMst` | Stores administrator account information. |
| `StudentMst` | Stores student records and account information. |
| `BookMst` | Stores book details and inventory quantities. |
| `BranchMst` | Stores academic branch information. |
| `PublicationMst` | Stores book publication information. |
| `RentMst` | Stores book issuance and return transactions. |
| `PenaltyMst` | Stores penalty and payment records. |

### Database Operations

The database uses stored procedures to perform operations such as:

- Inserting records.
- Retrieving records.
- Updating records.
- Deleting records.
- Authenticating users.
- Searching and filtering records.
- Processing book issuance and returns.
- Updating book inventory.
- Managing penalty records.

## Application Workflow

```mermaid
flowchart TD
    A[Login Page] --> B{User Type}

    B -->|Administrator| C[Admin Dashboard]
    B -->|Student| D[Student Dashboard]

    C --> E[Manage Books]
    C --> F[Manage Students]
    C --> G[Manage Branches and Publications]
    C --> H[Issue and Return Books]
    C --> I[Manage Penalties]
    C --> J[View Reports]

    D --> K[Browse Books]
    D --> L[View Borrowed and Returned Books]
    D --> M[View Penalties]
    D --> N[Manage Account]
```

## Getting Started

### Prerequisites

Ensure the following software is installed on your system:

- Microsoft Windows
- Microsoft Visual Studio with ASP.NET and web development workload
- .NET Framework 4.8.1 Developer Pack
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/prajwal-purohit/Library-Management-System-LMS.git
```

Navigate to the project directory:

```bash
cd Library-Management-System-LMS
```

### 2. Configure the Database

1. Open SQL Server Management Studio (SSMS).
2. Connect to your local SQL Server instance.
3. Open the `Library-Database` directory.
4. Execute the following scripts in the specified order:

   - `modify LibrarySP.txt`
   - `modify LibraryTable.txt`

The first script creates the `LibrarySystem` database and its tables. The second script creates the stored procedures required by the application.

### 3. Configure the Connection String

Open the following file:

```text
Library-System/web.config
```

Update the database connection string according to your SQL Server instance.

```xml
<connectionStrings>
    <add
        name="LibrarySystemConnectionString"
        connectionString="Data Source=YOUR_SERVER_NAME;Initial Catalog=LibrarySystem;Integrated Security=True"
        providerName="System.Data.SqlClient"
    />
</connectionStrings>
```

Replace `YOUR_SERVER_NAME` with your SQL Server instance name.

### 4. Open the Project

1. Launch Microsoft Visual Studio.
2. Select **File > Open > Web Site**.
3. Navigate to the `Library-System` directory.
4. Open the website.
5. Verify the database connection and DataSet configuration.
6. Build the website.

### 5. Create an Administrator Account

If the database does not contain an administrator account, create one using the `ADMIN_INSERT` stored procedure with appropriate local test credentials.

### 6. Run the Application

1. Set `Default.aspx` as the start page.
2. Press `F5` to start debugging or `Ctrl + F5` to run without debugging.
3. Open the application in your browser.
4. Log in using an administrator or registered student account.

## Future Enhancements

- Implement secure password hashing.
- Improve authentication and authorization.
- Develop a responsive and modern user interface.
- Improve overdue date and penalty calculations.
- Implement email reminders for book return deadlines.
- Integrate barcode and QR code scanning.
- Introduce online book reservation functionality.
- Implement advanced reporting and analytics.
- Add automated testing.
- Migrate the application to a modern ASP.NET Core framework.
- Deploy the application to a cloud platform.

## Security Note

This project is intended for educational and development purposes. The current authentication implementation uses direct password comparisons and should be upgraded to secure password hashing before production deployment.

Database credentials and other sensitive configuration values should not be committed to a public repository.

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Make the required changes.
4. Commit your changes.
5. Push the branch to your fork.
6. Open a pull request.

## Author

**Prajwal Purohit**

- GitHub: [prajwal-purohit](https://github.com/prajwal-purohit)
- LinkedIn: [prajwal-purohit](https://www.linkedin.com/in/prajwal-purohit/)
- Portfolio: [Prajwal Purohit](https://prajwalpurohit.lovable.app/)

---

If you found this project useful, consider giving the repository a star.
