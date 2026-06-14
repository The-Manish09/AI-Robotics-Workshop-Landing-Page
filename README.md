# Kidrove — AI & Robotics Summer Workshop

A responsive workshop landing page for [Kidrove](https://www.kidrove.com), built with React, TypeScript, Tailwind CSS, and Express.js.

## Workshop

**AI & Robotics Summer Workshop**
- Age Group: 8–14 Years
- Duration: 4 Weeks
- Mode: Online
- Fee: ₹2,999
- Start Date: 15 July 2026

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4 |
| Backend  | Express.js, TypeScript, MongoDB (Mongoose)  |
| Bonus    | Form validation, loading states, responsive design |

## Project Structure

```
Assignment/
├── client/          # React frontend
│   └── src/
│       ├── components/   # UI components
│       ├── api/          # API client
│       ├── data/         # Workshop content
│       └── utils/        # Form validation
├── server/          # Express API
│   └── src/
│       ├── routes/       # API routes
│       ├── models/       # MongoDB models
│       └── utils/        # Server validation
└── package.json     # Root scripts
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (optional — falls back to in-memory storage)

### Installation

```bash
# Install all dependencies
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### Environment Setup

```bash
cp server/.env.example server/.env
```

Edit `server/.env` if needed:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kidrove-workshop
```

### Run Development

```bash
# From project root — starts both client & server
npm install concurrently
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000

### API Endpoint

**POST /api/enquiry**

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210"
}
```

Success response (201):
```json
{
  "success": true,
  "message": "Enrollment enquiry submitted successfully...",
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "createdAt": "2026-06-13T..."
  }
}
```

## Features

- Hero section with workshop title, description, and CTA
- Workshop details cards (age, duration, mode, fee, start date)
- 6 learning outcomes
- 4 FAQ items with accordion UI
- Registration form with client & server validation
- Loading spinner on form submission
- Success confirmation state
- Fully responsive (mobile, tablet, desktop)
- Kidrove-inspired playful color palette

## Deployment

### Frontend (Vercel / Netlify)

Deploy the `client/` directory. Set build command to `npm run build` and output to `dist`.

### Backend (Railway / Render)

Deploy the `server/` directory. Set start command to `npm start`. Add `MONGODB_URI` environment variable.

## License

ISC
