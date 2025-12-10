# Madaar Solutions Ticketing System - Technical Documentation

**Version:** 1.0.0  
**Date:** December 10, 2025  
**Developer:** Abidi Mouhamed Ali  
**Repository:** [GitHub Link](https://github.com/abidimouhamedali2-ops/Madaar-Solutions)

---

## 1. Introduction

The **Madaar Solutions Ticketing System** is a robust, enterprise-grade internal application designed to streamline issue tracking and resolution within an organization. It serves as a centralized platform where employees can report issues (technical, financial, product-related) and administrators can manage, assign, and resolve them efficiently.

This project showcases a modern **Full-Stack Web Architecture**, leveraging **Django (Python)** for a secure, scalable backend and **React (JavaScript)** for a dynamic, responsive frontend. It emphasizes **User Experience (UX)** through advanced styling (Tailwind CSS, Shadcn/ui) and smooth animations (Framer Motion), while ensuring **Security** via Role-Based Access Control (RBAC) and JWT Authentication.

---

## 2. Concept & Requirements

### Problem Statement
Organizations often struggle with decentralized communication channels (email, chat) for support requests, leading to lost tickets, unclear status updates, and lack of accountability.

### Solution
A dedicated web application that provides:
*   **Structured Ticket Submission:** Standardized forms with priority, category, and attachments.
*   **Transparent Workflow:** Clear status tracking (New -> Under Review -> Resolved).
*   **Role-Based Access:** Distinct interfaces for **Admins** (Management Dashboard) and **Users** (Personal Ticket View).
*   **Performance Insights:** Visual analytics to track ticket volume and resolution efficiency.

### Key Features
*   **Secure Authentication:** Login system with JWT (JSON Web Tokens).
*   **Dashboard:** Interactive charts and KPIs (Key Performance Indicators).
*   **Ticket Lifecycle:** Create, View, Update, and Delete (CRUD) operations.
*   **File Attachments:** Support for uploading screenshots or documents.
*   **User Management:** Admin capability to create and manage user accounts.
*   **Responsive Design:** Fully functional on desktop and mobile devices.

---

## 3. Technologies & Tools

### Frontend (Client-Side)
*   **React 18+**: Component-based UI library for building interactive interfaces.
*   **Vite**: Next-generation frontend build tool for lightning-fast development.
*   **Tailwind CSS**: Utility-first CSS framework for rapid, custom styling.
*   **Shadcn/ui**: Reusable, accessible components built on Radix UI (Dialogs, Cards, Inputs).
*   **Framer Motion**: Production-ready animation library for React.
*   **Axios**: Promise-based HTTP client for API communication.
*   **Recharts**: Composable charting library for React.
*   **React Router DOM**: Client-side routing for seamless navigation.
*   **React Hot Toast**: Lightweight notifications.

### Backend (Server-Side)
*   **Django 4+**: High-level Python web framework for rapid development and clean design.
*   **Django REST Framework (DRF)**: Toolkit for building Web APIs.
*   **Simple JWT**: JSON Web Token authentication for DRF.
*   **SQLite**: Lightweight, serverless database (Development).
*   **Cloudinary**: Cloud-based image and video management (Integration ready).
*   **Django CORS Headers**: Handling Cross-Origin Resource Sharing.

### DevOps & Tools
*   **Git**: Version control system.
*   **Concurrently**: Utility to run multiple commands (frontend & backend) simultaneously.
*   **Postman**: API testing and documentation.

---

## 4. Architecture & Structure

The project follows a **Decoupled Monolith** architecture (or Client-Server architecture), where the frontend and backend are separate codebases communicating via RESTful APIs.

### Directory Structure
```
madaar-ticketing-system/
├── backend/                 # Django Project
│   ├── accounts/            # User authentication & management app
│   ├── tickets/             # Ticket management app
│   ├── config/              # Project settings & URL routing
│   ├── media/               # Local file storage (uploads)
│   └── manage.py            # Django CLI utility
├── frontend/                # React Project
│   ├── src/
│   │   ├── components/      # Reusable UI components (Header, Layout, UI/*)
│   │   ├── context/         # Global state (AuthContext)
│   │   ├── pages/           # Route components (Dashboard, Login, Tickets)
│   │   ├── services/        # API service layer (Axios config)
│   │   └── App.jsx          # Main application component
│   └── vite.config.js       # Vite configuration
└── package.json             # Root script runner
```

### Data Flow
1.  **User Action**: User submits a form (e.g., Login) on the Frontend.
2.  **API Request**: `authAPI.login()` in `services/api.js` sends a POST request via Axios.
3.  **Routing**: Django `urls.py` routes the request to the appropriate View.
4.  **Processing**: `LoginView` (DRF) validates data using a `Serializer`.
5.  **Database**: The View interacts with the `User` Model to verify credentials.
6.  **Response**: Backend returns a JSON response (e.g., Access Token).
7.  **UI Update**: Frontend `AuthContext` updates state, and React re-renders the UI.

### Database Schema (Key Models)
*   **User**: Extends `AbstractUser`. Fields: `role` (admin/user), `department`, `phone`.
*   **Ticket**: Core entity. Fields: `title`, `description`, `status`, `priority`, `category`, `attachment`, `created_by` (FK), `assigned_to` (FK).
*   **TicketStatusHistory**: Audit trail. Fields: `ticket` (FK), `old_status`, `new_status`, `changed_by` (FK).

---

## 5. Functionality & Features (Deep Dive)

### Authentication & Security
*   **JWT Implementation**: We use Access (short-lived) and Refresh (long-lived) tokens. The frontend intercepts 401 errors to automatically refresh the token, ensuring a seamless user session.
*   **Protected Routes**: A `ProtectedRoute` wrapper component checks `isAuthenticated` and `isAdmin` state before rendering sensitive pages, redirecting unauthorized users.

### Dashboard
*   **Dynamic Data**: The dashboard fetches real-time statistics (`DashboardStatsView`) tailored to the user's role.
    *   **Admins**: See total system tickets, user counts, and global activity.
    *   **Users**: See only *their* ticket stats and activity.
*   **Visualization**: Uses `Recharts` to render Bar Charts (Status Distribution) and Pie Charts (Categories).

### Ticket Management
*   **Creation**: A multi-step form using `FormData` to handle both text fields and file attachments simultaneously.
*   **Validation**: Frontend validation (required fields) + Backend validation (file size, extension, data integrity).
*   **Status Workflow**: Tickets move from `New` -> `Under Review` -> `Resolved`. Only Admins can change status.

### User Management
*   **Admin Exclusive**: Restricted to users with `role='admin'`.
*   **Create User Dialog**: A modal interface allowing admins to provision new accounts instantly.

---

## 6. Challenges & Solutions

### Challenge 1: File Uploads & Storage
**Issue:** Handling file uploads in a decoupled architecture can be tricky, especially with cloud storage (Cloudinary) configuration errors.
**Solution:** Implemented a robust fallback mechanism. The backend checks for valid Cloudinary credentials; if missing or invalid, it automatically falls back to `FileSystemStorage` (local media folder), ensuring the app never crashes due to missing keys.

### Challenge 2: Role-Based Data Isolation
**Issue:** Ensuring users only see their own data while admins see everything, without duplicating API endpoints.
**Solution:** Implemented logic in `get_queryset` methods in Django Views.
```python
def get_queryset(self):
    user = self.request.user
    if user.role == 'admin':
        return Ticket.objects.all()
    return Ticket.objects.filter(created_by=user)
```
This enforces security at the database query level.

### Challenge 3: Frontend State Management
**Issue:** Keeping the UI in sync with auth state (e.g., updating the header after login).
**Solution:** Used React Context API (`AuthContext`) to provide a global user state. The `AuthProvider` wraps the entire application, making user data accessible to any component.

---

## 7. Testing & Deployment

### Manual Testing Checklist
1.  **Authentication**: Login with Admin and User credentials. Verify redirection.
2.  **Ticket Creation**: Create a ticket with an attachment. Verify it appears in the list.
3.  **Dashboard**: Check if stats update after creating a ticket.
4.  **Permissions**: Try accessing `/users` as a regular user (should redirect).
5.  **User Creation**: Create a new user and try logging in with their credentials.

### Deployment Strategy
*   **Frontend**: Optimized for Vercel or Netlify. Run `npm run build` to generate static assets.
*   **Backend**: Dockerized or deployed to Railway/Render/Heroku. Requires setting `DEBUG=False` and configuring a production PostgreSQL database.

---

## 8. Interview Q&A Prep

**Q: Walk me through the project.**
**A:** "I built a full-stack ticketing system using Django and React. It solves the problem of internal issue tracking. I started by designing the database schema in Django, implementing JWT auth and RBAC. Then, I built a responsive React frontend using Shadcn/ui for a premium look. Key features include a real-time dashboard, file uploads, and admin user management."

**Q: Why did you choose this tech stack?**
**A:** "I chose **Django** for its 'batteries-included' approach—its ORM and Admin panel saved significant backend time. **React** was chosen for its component reusability and rich ecosystem. **Tailwind/Shadcn** allowed me to build a professional, accessible UI very quickly without writing custom CSS from scratch."

**Q: How does the frontend communicate with the backend?**
**A:** "Via RESTful APIs. I used **Axios** with interceptors. The interceptor attaches the JWT access token to every request header. If a token expires, the response interceptor catches the 401 error, uses the refresh token to get a new access token, and retries the original request transparently."

**Q: What was the most challenging part?**
**A:** "Integrating the file upload feature with the decoupled frontend was interesting. I had to ensure the `Content-Type` was set to `multipart/form-data` and handle the file object correctly in React state. On the backend, I implemented a robust storage fallback system to handle both local and cloud storage environments gracefully."

**Q: How would you scale this application?**
**A:** "To scale, I would:
1.  Switch from SQLite to **PostgreSQL**.
2.  Implement **Redis** for caching dashboard stats and handling session data.
3.  Use **Celery** for asynchronous tasks (e.g., sending email notifications when a ticket is updated).
4.  Containerize the app using **Docker** and orchestrate with **Kubernetes**."

---

*This documentation serves as a comprehensive guide to the Madaar Solutions Ticketing System, demonstrating technical proficiency, architectural understanding, and attention to detail.*
