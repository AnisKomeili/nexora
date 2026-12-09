# NEXORA — Real Estate Company Website

A modern, full-stack corporate website for a real estate company. Built from scratch (no WordPress or site builders) with a React + TypeScript frontend and a Node.js + Express backend that stores contact messages in a SQLite database, plus a password-protected admin page to manage them.

<!-- Replace with your own screenshot: put the file in docs/ and update the path -->
![NEXORA home page](docs/home-page.png)

## Features

- **Responsive, luxury-style landing page** with sections: Hero, About, Partners, Properties, How We Work, Reviews, Contact, Footer
- **Contact form** connected to a real REST API
- **Server-side validation** (required fields, email format, length limits, trimmed input)
- **SQLite database** for persistent storage (a single file, zero setup)
- **Admin panel** at `/admin` to view and delete messages, protected by a password
- Safe SQL using prepared statements (protection against SQL injection)
- Secrets kept in `.env` (never committed)

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express, TypeScript, ts-node, Nodemon |
| Database | SQLite (Node's built-in `node:sqlite`) |
| Tooling | dotenv, CORS, Git |

## Design

| Color | Hex |
| --- | --- |
| Charcoal | `#202525` |
| Teal | `#56747B` |
| Warm cream | `#F5F5F3` |
| Bronze | `#B69A70` |
| Gray | `#777777` |

## Project Structure

```
nexora/
├── public/
│   └── images/
├── src/
│   ├── components/        # Navbar
│   ├── sections/          # Hero, About, Partners, Properties, HowWeWork,
│   │                      # Reviews, Contact, Footer, Admin
│   ├── App.tsx
│   └── index.css
├── server/
│   ├── src/
│   │   └── index.ts       # Express server, validation, SQLite, admin API
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
└── package.json
```

## Getting Started

### Requirements

- **Node.js 22.13 or newer** (the backend uses the built-in `node:sqlite` module)
- npm

### 1. Clone and install

```bash
git clone https://github.com/AnisKomeili/nexora.git
cd nexora

# frontend dependencies
npm install

# backend dependencies
cd server
npm install
```

### 2. Configure the backend

Create `server/.env` (see `server/.env.example`):

```
ADMIN_PASSWORD=choose-a-strong-password
```

### 3. Run both servers (two terminals)

```bash
# Terminal 1: frontend (from the project root)
npm run dev
# -> http://localhost:5173

# Terminal 2: backend (from /server)
npm run dev
# -> http://localhost:5000
```

The database file `server/nexora.db` is created automatically on first run.

### 4. Use it

- Website: `http://localhost:5173`
- Admin panel: `http://localhost:5173/admin` (log in with `ADMIN_PASSWORD`)

## API Reference

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/` | – | Health check |
| GET | `/api/test` | – | Test the API |
| POST | `/api/contact` | – | Submit a contact message (validated) |
| GET | `/api/admin/messages` | `x-admin-password` header | List all messages |
| DELETE | `/api/admin/messages/:id` | `x-admin-password` header | Delete a message |

**Example request**

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Ali","email":"ali@example.com","subject":"Villa inquiry","message":"I would like more information."}'
```

**Validation rules:** all fields required; name ≤ 100, email ≤ 150 and valid format, subject ≤ 150, message 10–2000 characters.

## What I Learned

- Building a typed React app with TypeScript and Tailwind CSS
- How a request travels from the browser (`fetch`) to an Express route and into a database
- Designing a small REST API with validation and proper HTTP status codes (201, 400, 401, 500)
- Working with SQL (tables, prepared statements) in SQLite
- Protecting routes with middleware and keeping secrets in environment variables
- Debugging real-world problems (network issues, port conflicts, TypeScript compile errors)

## Roadmap

- [ ] Load properties from the database and manage them from the admin panel (full CRUD)
- [ ] Token-based admin login with rate limiting
- [ ] Deployment (frontend + backend)
- [ ] Email notification on new messages

## License

This project is for learning and portfolio purposes.

