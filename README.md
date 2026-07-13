# ChronoHub - Watch Store E-Commerce Web Application

ChronoHub is a full-stack luxury watch e-commerce platform built with React (Vite) and ASP.NET Core Web API.

## Prerequisites
- Node.js (v18+)
- .NET 8 SDK
- SQL Server (LocalDB or a full SQL Server instance)

## Backend Setup
1. Navigate to the API folder:
   ```bash
   cd ChronoHub.API
   ```
2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```
3. Create the SQL Server Database:
   - Ensure your SQL Server instance is running.
   - Update the `DefaultConnection` string in `appsettings.json` if necessary. (By default it uses `(localdb)\mssqllocaldb`).
   - Run Entity Framework migrations:
     ```bash
     dotnet ef database update
     ```
4. Run the API:
   ```bash
   dotnet run
   ```
   The backend API should now be running at `https://localhost:xxxx` (check console for port) and Swagger UI is available at `https://localhost:xxxx/swagger`.

## Frontend Setup
1. Navigate to the UI folder:
   ```bash
   cd ChronoHub.UI
   ```
2. Install NPM packages:
   ```bash
   npm install
   ```
3. Run the React Development Server:
   ```bash
   npm run dev
   ```
   The frontend will be accessible at `http://localhost:5173`.

## Test Credentials
- **Admin**: admin@chronohub.com / Admin@123
