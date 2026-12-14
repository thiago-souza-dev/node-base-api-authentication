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

Node.js · TypeScript · Express · Passport (JWT) · jsonwebtoken · bcrypt · Sequelize · MySQL · Nodemailer · dotenv · CORS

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

## Security notes

- Passwords are hashed with bcrypt (bcryptjs, 10 salt rounds). Only the hash is stored, and login compares the sent password with the stored hash.
- JWT tokens expire after 2 hours.
- Register returns proper HTTP status codes (201 created, 400 missing fields, 409 email already exists).

## Known limitations

This is a learning project and is not ready for production:

- Input validation is minimal (no email format or password strength checks).
- There is no rate limiting on login.
- Users created before the bcrypt change, with plain text passwords, cannot log in and must register again.
