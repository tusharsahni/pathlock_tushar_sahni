# PLC Task Manager — Home Assignment 1

Simple full-stack Task Manager (Assignment 1).  
Backend: .NET 8 Web API (in-memory).  
Frontend: React + TypeScript (Vite).

## Repo structure
See file list in the repository root.

## Prerequisites
- .NET 8 SDK (check with `dotnet --version`)
- Node.js (18+) and npm

## Run backend
```bash
cd backend/TaskApi
dotnet restore
dotnet run --urls http://localhost:5000
