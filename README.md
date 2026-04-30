# TaskTrackPro - Full Stack MERN Application

This document outlines the architecture and folder structure of the TaskTrackPro application. The project is organized using industry-standard **MERN (MongoDB, Express, React, Node.js)** best practices, specifically following the **MVC (Model-View-Controller)** architecture on the backend and a **Component-Based Architecture** on the frontend.

---

## 🏗️ 1. Overall Architecture

The project is split into two completely separate applications that communicate via RESTful APIs:
- `/backend`: The Node.js/Express server that handles database connections, business logic, and security.
- `/frontend`: The React.js application that provides the interactive User Interface.

---

## ⚙️ 2. Backend Structure (`/backend`)

The backend follows a strict **MVC (Model-View-Controller)** pattern. This makes it very easy to explain: requests come into **Routes**, are processed by **Controllers**, which read/write data using **Models**.

* **`index.js`** 
  * The main entry point. It configures the Express server, applies middleware (like CORS and JSON parsing), and maps the API routes.
* **`/config`** 
  * `db.js`: Contains the logic to connect to the MongoDB database using Mongoose.
* **`/models`** *(The "M" in MVC)*
  * Defines the database schemas.
  * `User.js`: Schema for authentication (username, email, hashed password).
  * `Task.js`: Schema for tasks (title, description, status, priority, createdBy).
  * `TimeLog.js`: Schema for time tracking (taskId, startTime, endTime, duration).
* **`/controllers`** *(The "C" in MVC)*
  * The actual "brains" or business logic of the app.
  * `authController.js`: Handles login/register and password hashing.
  * `taskController.js`: Handles creating, updating, deleting tasks, and starting/stopping timers.
  * `dashboardController.js`: Computes aggregated statistics (total tasks, time spent) for the dashboard.
* **`/routes`** *(The "V" / Routing in MVC)*
  * Maps URLs (like `/api/tasks`) to their specific Controller functions.
* **`/middleware`**
  * `auth.js`: Security layer that intercepts requests, checks the JWT token, and ensures the user is logged in.
  * `errorMiddleware.js`: Catches errors globally so the server doesn't crash, returning clean JSON errors.
* **`/utils`**
  * `generateToken.js`: A helper function to create JSON Web Tokens (JWT) for secure login sessions.

---

## 🎨 3. Frontend Structure (`/frontend`)

The frontend is a modern React application utilizing Tailwind CSS for styling and React Router for navigation.

* **`src/App.js` & `src/index.js`**
  * The root files. `App.js` contains the React Router configuration, defining which URLs load which pages, and wrapping the app in the `AuthProvider` for global state.
* **`src/pages`**
  * The main views of the application.
  * `Landing.js`: The public-facing 3D landing page.
  * `Login.js` & `Register.js`: Split-panel authentication pages.
  * `Dashboard.js`: The main workspace showing aggregated stats and active time tracked.
  * `Tasks.js`: The management page for creating, editing, deleting, and tracking tasks.
* **`src/components`**
  * Reusable UI building blocks.
  * `Navbar.js`: The top navigation bar.
  * `TaskCard.js`: The rich card showing individual task details and timer buttons.
  * `TaskForm.js`: The form used for both creating and editing tasks.
  * `StatCard.js`: The small metric boxes on the dashboard.
* **`src/context`**
  * `AuthContext.js`: Manages global React state. It stores the logged-in user's data and token in `localStorage` so the user stays logged in even if they refresh the page.
* **`src/api`**
  * `config.js`: Sets up an Axios instance. It acts as a middleman, automatically attaching the user's JWT security token to every outgoing request to the backend.
* **`src/index.css`**
  * The global design system. Contains all the custom Tailwind `@apply` rules for buttons, forms, and cards to keep the UI consistent.

---

## 🔄 Data Flow Example (Explaining to your Professor)

If your professor asks **"How does creating a task work?"**, you can trace the flow like this:

1. **Frontend UI:** The user types into `TaskForm.js` on the `Tasks.js` page and clicks "Save".
2. **Frontend API:** The `api.post('/tasks')` function sends a JSON request to the backend. The `AuthContext` token is automatically attached to the header.
3. **Backend Middleware:** `auth.js` intercepts the request, verifies the token, and attaches the user's ID to the request.
4. **Backend Route:** `taskRoutes.js` sees the `POST` request to `/` and forwards it to `createTask` in the controller.
5. **Backend Controller:** `taskController.js` validates the data and uses `Task.create()` (the Model) to save it to MongoDB.
6. **Response:** The backend sends a `201 Created` JSON response back to the frontend, which updates the React state to show the new task instantly.
