# 🎯 LeadDesk Mini — Full-Stack Interview Preparation Guide

> **Prepared for Digital Heroes Qualification Task (Role 04 – Full Stack Development)**  
> *Use this guide to comfortably explain every architectural decision, backend controller, frontend hook, security pattern, and database strategy during senior developer technical interviews.*

---

## 📚 Table of Contents
1. [Architecture Overview & Key Selling Points](#1-architecture-overview--key-selling-points)
2. [Backend Deep-Dive (Line-by-Line Function Explanations)](#2-backend-deep-dive-line-by-line-function-explanations)
3. [Frontend Deep-Dive (Hooks, Services & State Management)](#3-frontend-deep-dive-hooks-services--state-management)
4. [Security & Authentication Flow](#4-security--authentication-flow)
5. [Database Design & Performance Tuning](#5-database-design--performance-tuning)
6. [Top 15 Senior Developer Interview Questions & Ideal Answers](#6-top-15-senior-developer-interview-questions--ideal-answers)

---

## 1. Architecture Overview & Key Selling Points

When asked: *"Can you walk us through the architecture of your project?"*

### 💡 High-Level Summary to Give Interviewers:
> *"LeadDesk Mini is built using a decoupled MERN architecture with TypeScript on the frontend and Node.js/Express on the backend. 
> 
> Security is prioritized using **HTTP-Only Cookie JWT authentication** to completely eliminate XSS token theft risks. 
> 
> Validation uses a **dual-layer strategy** — Zod on the client for real-time UI feedback, and Express-Validator on the server to prevent untrusted requests. 
> 
> For responsiveness, the database uses **MongoDB indexes** on sorting and search fields, while the client uses a **custom debounce hook** for zero-lag live filtering."*

---

## 2. Backend Deep-Dive (Line-by-Line Function Explanations)

### A. Database Connection (`server/config/db.js`)
- **`connectDB()`**: Asynchronous function initializing `mongoose.connect()`. 
  - *Interview Pitch*: *"Uses Mongoose connection pooling with fallback logging. If the database fails to connect, the server gracefully logs the error and terminates execution rather than serving unhandled rejection promises."*

### B. Mongoose Schemas (`server/models/`)
1. **`User.js` (Admin Schema)**:
   - **`pre('save')` hook**: Automatically hashes passwords using `bcrypt.genSalt(12)` before saving to MongoDB.
   - **`matchPassword(enteredPassword)`**: Instance method using `bcrypt.compare()` to check login attempts without ever exposing plain-text passwords.
   - **`select: false` on password**: Ensures password hashes are excluded from database query results by default.
2. **`Lead.js` (Lead Schema)**:
   - Contains strict `enum` validation for `status` (`['New', 'Contacted', 'Closed']`) and `budget` ranges (`₹50,000–₹2,00,000`, etc.).
   - Indexes: `leadSchema.index({ createdAt: -1 })` optimizes query execution for newest-first sorting.

### C. Middlewares (`server/middleware/`)
1. **`authMiddleware.js` -> `protect`**:
   - Inspects `req.cookies.token` (or fallback `Authorization: Bearer`).
   - Verifies token signature using `jwt.verify(token, process.env.JWT_SECRET)`.
   - Fetches user from DB (`User.findById(decoded.id).select('-password')`) and attaches to `req.user`.
   - Returns HTTP 401 if missing, expired, or tampered.
2. **`errorMiddleware.js` -> `notFound` & `errorHandler`**:
   - Centralized error pipeline catching invalid ObjectIds (`CastError`), duplicate email constraints (`code 11000`), and schema validation errors, returning structured `{ success: false, message }` JSON.

### D. Controllers (`server/controllers/`)
1. **`authController.js`**:
   - **`login`**: Checks `express-validator` results, verifies email existence, compares password via `matchPassword()`, generates JWT, sets `HTTPOnly`, `SameSite=Lax/Strict`, `Secure` cookie, and returns user payload.
   - **`logout`**: Overwrites the `token` cookie with an expired token (`expires: new Date(Date.now() + 1000)`), cleanly invalidating browser session.
   - **`getMe`**: Returns logged-in admin user info for frontend session rehydration.
2. **`leadController.js`**:
   - **`createLead`**: Validates payload and saves new lead with default status `'New'`.
   - **`getLeads`**: Handles pagination (`page`, `limit`, `skip`), status filtering, and regex multi-field search (`$or: [{ name }, { email }]`). Returns data array and `pagination` metadata.
   - **`updateLeadStatus`**: Finds lead by ID and updates `status` (`New` -> `Contacted` -> `Closed`) in MongoDB.
   - **`getLeadStats`**: Runs concurrent counts (`countDocuments()`) for total, new, contacted, and closed leads alongside top 5 recent submissions.
   - **`exportLeadsCSV`**: Generates RFC-4180 compliant CSV content, sets `Content-Type: text/csv` header, and streams downloadable file.

---

## 3. Frontend Deep-Dive (Hooks, Services & State Management)

### A. Custom Hooks (`client/src/hooks/`)
1. **`useDebounce<T>(value, delay = 350)`**:
   - Uses `useState` and `useEffect` with a `setTimeout` cleanup function (`clearTimeout`).
   - *Why it matters*: Prevents sending an API request on every keystroke in search bar. Waits until user pauses typing for 350ms before firing search query.
2. **`useLeads()`**:
   - Encapsulates lead list state, analytics stats, pagination, search state, status filters, optimistic status updates, and CSV export logic.
3. **`useAuth()`**:
   - Convenience wrapper consuming `AuthContext`.

### B. Contexts (`client/src/contexts/`)
1. **`AuthContext.tsx`**:
   - Manages global `user`, `isAuthenticated`, and `isLoading` states.
   - Calls `/api/auth/me` on initial app render to persist session on page refresh.
2. **`ThemeContext.tsx`**:
   - Toggles `'dark'` class on `document.documentElement` (HTML root) and syncs user preference to `localStorage`.

### C. Key UI Components (`client/src/components/`)
1. **`LeadFormSection.tsx`**:
   - Built with **React Hook Form** + `@hookform/resolvers/zod`.
   - Validates name (min 2 chars), valid email regex, budget selection, and message length (min 10 chars).
   - Displays real-time field error indicators and loading state button.
2. **`LeadTable.tsx`**:
   - Renders responsive table with dynamic status badges (Amber, Blue, Emerald).
   - Contains real-time status select dropdown firing `onUpdateStatus` immediately.
   - Includes message inspection modal & pagination controls.
3. **`Footer.tsx`**:
   - Contains mandatory Digital Heroes qualification link (`https://digitalheroesco.com`).

---

## 4. Security & Authentication Flow

### 🔒 Why HTTP-Only Cookies over LocalStorage?
- **LocalStorage vulnerability**: Tokens stored in `localStorage` or `sessionStorage` are readable by any client-side JavaScript script, making them vulnerable to **XSS (Cross-Site Scripting)** attacks.
- **HTTP-Only solution**: Setting `httpOnly: true` in the HTTP set-cookie header prevents browser JavaScript (including malicious scripts) from accessing the raw token, securing the admin session.

```
[Browser Client]  ---(1) POST /api/auth/login--->  [Express Backend]
[Browser Client]  <--(2) Set-Cookie: token=JWT;  [Express Backend]
                         HttpOnly; SameSite=Lax-- 
[Browser Client]  ---(3) GET /api/leads (Cookie)---> [authMiddleware]
```

---

## 5. Database Design & Performance Tuning

1. **MongoDB Text & Date Indexing**:
   ```javascript
   leadSchema.index({ createdAt: -1 });
   leadSchema.index({ name: 'text', email: 'text' });
   ```
   - *Interview Explanation*: *"By indexing `createdAt` in descending order, sorting operations for recent leads execute in `O(log N)` index lookups instead of expensive in-memory collection scans (`O(N)`)."*

2. **UTF-8 BOM CSV File Export**:
   - The CSV download function prepends `new Uint8Array([0xEF, 0xBB, 0xBF])` (UTF-8 Byte Order Mark) so Microsoft Excel and Apple Numbers recognize currency symbols (`₹`) without character encoding corruption.

---

## 6. Top 15 Senior Developer Interview Questions & Ideal Answers

#### Q1: Why did you choose React + Vite over traditional CRA or Next.js for this task?
> **Answer**: Vite utilizes native ES modules (ESM) during development, giving instant server startup (<300ms) and HMR (Hot Module Replacement) regardless of app size. For a SPA dashboard like LeadDesk Mini, Vite provides lightweight, blazingly fast build performance without Next.js SSR server overhead.

#### Q2: How do you handle form validation and why double validate on server side?
> **Answer**: We use **Zod** with **React Hook Form** on the frontend for immediate UI feedback. However, frontend validation can be bypassed easily using tools like Postman or cURL. Therefore, we mirror every rule on the server using **express-validator**, enforcing strict security contracts regardless of request origin.

#### Q3: How does your debounced search work?
> **Answer**: `useDebounce` wraps the search input state. Each keystroke clears the previous timer (`clearTimeout`) and schedules a new execution in 350ms. The network call only triggers when the user stops typing, reducing database queries by up to 80%.

#### Q4: How does status updating work in the Admin Dashboard?
> **Answer**: When an admin changes a dropdown (`New` -> `Contacted`), an optimistic state change updates the UI instantly, followed by a `PATCH /api/leads/:id` API call. If the server fails, the state reverts automatically and displays an error toast.

#### Q5: How do you prevent unauthorized access to `/admin`?
> **Answer**: We wrap `/admin` with a `<ProtectedRoute>` component. On render, it checks `AuthContext`. If `isLoading` is true, it displays a skeleton loader. If `isAuthenticated` is false, it redirects the user to `/login` using React Router's `<Navigate replace />`.

#### Q6: How do you handle password security?
> **Answer**: Passwords are never stored in plain text. Mongoose `pre('save')` hashes passwords using `bcryptjs` with 12 salt rounds. When logging in, `bcrypt.compare()` checks hashes in constant time to prevent timing attacks.

#### Q7: What CORS configuration did you implement?
> **Answer**: We enabled `cors({ origin, credentials: true })`. `credentials: true` is mandatory to allow browsers to attach HTTP-Only cookies cross-origin. We also set `exposedHeaders: ['Content-Disposition']` for CSV downloads.

#### Q8: How is pagination implemented?
> **Answer**: The backend `getLeads` controller reads `page` and `limit` query params, computing `skip = (page - 1) * limit`. It uses Mongoose `.skip()` and `.limit()` alongside `countDocuments()` to return dataset slices and total page metadata.

#### Q9: What happens if JWT expires?
> **Answer**: `jwt.verify()` throws a `TokenExpiredError`. The `authMiddleware` catches this, returns HTTP 401 Unauthorized, and the frontend Axios interceptor clears authentication state and redirects to `/login`.

#### Q10: How do you ensure high performance on large lead volumes?
> **Answer**: Database indexing on `createdAt`, paginated API endpoints, projection (`select`), debounced search requests, and lean React component re-rendering.

#### Q11: How do you prevent XSS & CSRF?
> **Answer**:
> - **XSS**: React automatically escapes strings before rendering in JSX, preventing script injection. HTTP-Only cookies prevent JS token access.
> - **CSRF**: Cookies are marked `SameSite=Lax` or `Strict` to prevent cross-site request forgery from unauthorized third-party sites.

#### Q12: Why use Mongoose instead of native MongoDB driver?
> **Answer**: Mongoose provides schema enforcement, strong data typing, pre/post hooks (like auto password hashing), validation middleware, and clean query builder methods.

#### Q13: How is Dark Mode persisted?
> **Answer**: `ThemeContext` reads `localStorage.getItem('leaddesk_theme')` or system preference (`prefers-color-scheme`), toggling the `'dark'` CSS class on the root `<html>` element.

#### Q14: How does your CSV export function work?
> **Answer**: The backend constructs an RFC-4180 compliant CSV string, escaping quotes and line breaks. The frontend receives a `blob`, prepends a UTF-8 BOM (`0xEF, 0xBB, 0xBF`), creates an object URL (`window.URL.createObjectURL`), triggers a link download, and cleans up memory.

#### Q15: If you had more time, what would you add?
> **Answer**: Multi-admin team roles (Super Admin vs Viewer), automated email notifications via SendGrid/Nodemailer upon lead submission, webhooks to integrate with Slack/HubSpot, and custom lead assignment to specific team members.
