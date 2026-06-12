# Protfolio Backend

Simple Node/Express backend for receiving contact form submissions.

Setup:

```bash
cd server
npm install express cors
npm start
```

The server listens on port 3000 by default.

Endpoints:
- `POST /contact` — accepts JSON `{ name, email, message }` and stores it in `messages.json`.
- `GET /messages` — returns saved messages (for local testing only).
