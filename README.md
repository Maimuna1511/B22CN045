# AFFORDMED URL Shortener (Client-side)
A single-page React application (client-only) that implements a URL shortener with analytics and client-side routing.

Run:
1. `npm install`
2. `npm start` (app runs on http://localhost:3000)

Features:
- Shorten up to 5 URLs at once.
- Optional custom shortcode (alphanumeric).
- Default validity: 30 minutes when omitted.
- Client-side redirect handling (`/:code`).
- Click tracking: timestamp, document.referrer as source, and geolocation if user allows it.
- Persistence via localStorage.
- Custom Logging Middleware (`src/loggingMiddleware.js`) used instead of console logs.

Note: This is a client-side project for the Campus Hiring evaluation. Do not add server components.
