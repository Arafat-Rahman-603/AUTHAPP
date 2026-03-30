# Next.js Auth — MongoDB + Nodemailer

A production-ready authentication system built with **Next.js 14 (App Router)**, **TypeScript**, **MongoDB/Mongoose**, and **Nodemailer**.

## Features

- ✅ **Register** with name, email & password
- ✅ **Email verification** (token expires in 24h)
- ✅ **Login** with JWT stored in HttpOnly cookie
- ✅ **Logout**
- ✅ **Forgot password** (sends reset email)
- ✅ **Reset password** (token expires in 1h)
- ✅ **Route protection** via Next.js middleware
- ✅ **Password hashing** with bcrypt (cost 12)
- ✅ **Password strength indicator**
- ✅ Secure token hashing with SHA-256
- ✅ User enumeration protection on forgot-password

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts   POST /api/auth/register
│   │   │   ├── login/route.ts      POST /api/auth/login
│   │   │   ├── logout/route.ts     POST /api/auth/logout
│   │   │   └── me/route.ts         GET  /api/auth/me
│   │   ├── verify-email/route.ts   GET  /api/verify-email?token=...
│   │   ├── forgot-password/route.ts POST /api/forgot-password
│   │   └── reset-password/route.ts  POST /api/reset-password
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── verify-email/page.tsx
│   ├── forgot-password/page.tsx
│   ├── reset-password/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── db.ts          MongoDB connection (cached)
│   ├── email.ts       Nodemailer + email templates
│   └── jwt.ts         Sign / verify JWT
├── models/
│   └── User.ts        Mongoose User model
└── middleware.ts       Route protection
```

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local` and fill in your values:

```env
# MongoDB (local or Atlas)
MONGODB_URI=mongodb://localhost:27017/nextjs-auth

# JWT
JWT_SECRET=your-very-secret-key
JWT_EXPIRES_IN=7d

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
APP_NAME=AuthApp

# SMTP (Gmail example — use App Password, not your real password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=you@gmail.com
```

#### Gmail Setup
1. Enable 2FA on your Google account
2. Go to **Google Account → Security → App Passwords**
3. Generate an app password and use it as `SMTP_PASS`

#### Mailtrap (for local dev/testing — no real emails sent)
```env
SMTP_HOST=sandbox.smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=<mailtrap-user>
SMTP_PASS=<mailtrap-pass>
```

### 3. Start MongoDB

```bash
# Local (macOS/Linux)
mongod --dbpath ~/data/db

# Or use MongoDB Atlas (cloud) — just set MONGODB_URI accordingly
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## API Reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{ name, email, password }` | Register new user |
| POST | `/api/auth/login` | `{ email, password }` | Login, sets cookie |
| POST | `/api/auth/logout` | — | Clears cookie |
| GET | `/api/auth/me` | — | Get current user |
| GET | `/api/verify-email` | `?token=...` | Verify email token |
| POST | `/api/forgot-password` | `{ email }` | Send reset email |
| POST | `/api/reset-password` | `{ token, password }` | Reset password |

---

## Security Notes

- Tokens are SHA-256 hashed before storing in MongoDB
- JWT stored in `HttpOnly; SameSite=Lax` cookie — not accessible via JS
- Passwords hashed with bcrypt at cost factor 12
- Forgot password always returns same message (prevents user enumeration)
- Token expiry enforced server-side (24h verify, 1h reset)

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **MongoDB** + **Mongoose**
- **bcryptjs** — password hashing
- **jsonwebtoken** — JWT auth
- **Nodemailer** — email delivery
- **Node.js crypto** — token generation
