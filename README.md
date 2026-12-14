# Authentication API — Node.js + TypeScript

A base REST API with user registration, login and JWT-protected routes, using Passport.

> Study project from a Node.js + TypeScript course (2022).

## Features

- User registration and login, with users stored in MySQL through Sequelize
- JWT tokens generated on register and login
- Protected routes with Passport JWT strategy (Bearer token)
- An alternative custom auth middleware, kept for reference, and a Basic Auth version (commented)
- Email sending with Nodemailer through an SMTP sandbox (Mailtrap)
- Central error handler and JSON 404

## Tech stack

Node.js · TypeScript · Express · Passport (JWT) · jsonwebtoken · Sequelize · MySQL · Nodemailer · dotenv · CORS

## Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/ping` | — | Health check |
| POST | `/register` | — | Create a user (`email`, `password`) and return a token |
| POST | `/login` | — | Return a token for valid credentials |
| GET | `/list` | Bearer JWT | List user emails |
| POST | `/contato` | — | Send a test email |

## Running locally

1. Create a MySQL database with a `users` table (`id`, `email`, `password`).
2. Copy `.env.example` to `.env` and fill in your values, including a long random `JWT_SECRET_KEY`.
3. Install and run:

```bash
npm install -g nodemon typescript ts-node
npm install
npm run start-dev
```

## Known limitations

This is a learning project and is not ready for production:

- Passwords are stored in plain text. A real system would hash them with bcrypt or argon2.
- Tokens have no expiration time.
- Input validation is minimal.
