# PayForTask Backend

## Setup

1. Install dependencies:
   npm install

2. Set up PostgreSQL database and update DATABASE_URL in .env

3. Run the server:
   npm run dev

## API Endpoints

- POST /api/auth/register
- POST /api/auth/login
- GET /api/users/profile
- PUT /api/users/profile
- POST /api/technicians/profile
- GET /api/technicians/profile
- PUT /api/technicians/profile
- GET /api/technicians
- GET /api/technicians/search?skill=...
- GET /api/services
- POST /api/services
- GET /api/services/:id
- POST /api/jobs
- GET /api/jobs/my
- GET /api/jobs/:id
- PUT /api/jobs/:id/status
- PUT /api/jobs/:id/complete
- POST /api/payments/pay
- GET /api/payments/job/:jobId
- PUT /api/payments/approve/:jobId
- PUT /api/payments/dispute/:jobId

## Database Tables

- users
- technicians
- services
- jobs
- payments
- reviews

## Features

- JWT Authentication
- Escrow payments
- Auto-approval after 48 hours
- Technician verification (placeholder)