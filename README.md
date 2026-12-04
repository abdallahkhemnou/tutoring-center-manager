# Tutoring Center Manager

Desktop management system for a real private school, built as a work placement project. It replaces paper records with one simple app for the owner: payments, receipts, language groups, VIP classes, tutoring and attendance.

> **Status:** in development.

## Features

**Payments**
- Record student payments for books, study or both
- Every payment is saved as its own record with its date and the remaining balance
- Partial and complete payments, with a list of unpaid balances
- Receipt printing on the connected printer
- Teacher payments, with the history of what was paid and when

**Languages**
- Kids, adolescents and adults, organised by level (kids 1 to 6, others A1 and up)
- Groups with schedule and teacher
- VIP classes with attendance and rescheduling

**Tutoring**
- Primary, middle and high school, by year and module
- Groups with schedule, teacher and student count

**Attendance**
- Present and absent marking per session, with history

**Other**
- Students and teachers management
- Automatic data backup

## Tech stack

- Electron (desktop app)
- React and Vite (interface)
- Node.js and Express (local API)
- PostgreSQL (database)

## Project structure

```
client/     React interface
server/     Express API and database access
electron/   Electron main process
```

## Run it locally

Requirements: Node.js 22 and PostgreSQL.

```bash
# interface
cd client
npm install
npm run dev

# API (new terminal)
cd server
npm install
node index.js

# desktop window (new terminal, from the project root)
npm install
npm run electron
```

Create a `server/.env` file with your own database settings (see `server/.env.example` once it is added).

## Privacy

This repository contains no real student or school data. All data lives in a local database on the school's computer, and sample data is used for screenshots.

## Author

Abdallah Khemnou, [GitHub](https://github.com/abdallahkhemnou)