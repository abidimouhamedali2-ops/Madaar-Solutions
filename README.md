# Madaar Solutions Internal Ticketing System

A comprehensive ticketing system built with Django (Backend) and React (Frontend) for Madaar Solutions. This system allows employees to submit support tickets and admins to manage them with a modern, responsive interface.

**[📄 View Full Project Documentation](./Project_Documentation.md)**  
*(Detailed guide covering architecture, features, and interview Q&A)*

---

## 🚀 Features

*   **Authentication:** Secure JWT-based authentication with role-based access (Admin/User).
*   **Ticket Management:** Create, view, update, and delete tickets.
*   **File Attachments:** Support for file uploads (integrated with Cloudinary, with local fallback).
*   **Dashboard:** Interactive dashboard with statistics and charts.
*   **User Management:** Admin interface to create and manage users.
*   **Responsive Design:** Built with Tailwind CSS and Shadcn/ui for a premium look and feel.
*   **Search & Filtering:** Advanced filtering by status, category, priority, and search functionality.

## 🛠️ Tech Stack

*   **Backend:** Django, Django REST Framework, SimpleJWT, SQLite (Dev), Cloudinary Storage.
*   **Frontend:** React, Vite, Tailwind CSS, Shadcn/ui, Framer Motion, Recharts, Axios.
*   **DevOps:** Concurrently (for seamless dev execution).

## 📂 Project Structure

```
madaar-ticketing-system/
├── backend/                 # Django Backend
│   ├── config/             # Project settings
│   ├── accounts/           # User authentication & management
│   ├── tickets/            # Ticket logic & API
│   ├── requirements.txt    # Python dependencies
│   └── manage.py
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   ├── context/        # Auth context
│   │   └── services/       # API integration
│   ├── package.json        # Node dependencies
│   └── vite.config.js
├── package.json            # Root script runner
└── Project_Documentation.md # Detailed Technical Docs
```

## ⚙️ Quick Setup (Seamless)

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/abidimouhamedali2-ops/Madaar-Solutions.git
    cd Madaar-Solutions
    ```

2.  **Install Dependencies (Root):**
    ```bash
    npm install
    npm run install:all
    ```
    *This script installs root dependencies, frontend packages, and backend Python requirements automatically.*

3.  **Run the Application:**
    ```bash
    npm run dev
    ```
    *This command runs both the Django backend (port 8000) and React frontend (port 5173) simultaneously.*

    *   **Frontend:** [http://localhost:5173](http://localhost:5173)
    *   **Backend API:** [http://localhost:8000](http://localhost:8000)

---

## 🧪 Test Checklist

1.  **Login**: Open `http://localhost:5173`, enter `admin` / `admin123` (or your superuser credentials). Should redirect to Dashboard.
2.  **Dashboard**: Check "Recent Activity" for user names. Check stats.
3.  **Create Ticket**: Go to "New Ticket", fill form, upload file, submit. Should succeed.
4.  **Users**: Go to "Users", click "Add User", fill form, submit. Should create user.
5.  **Logout**: Click logout. Should go to login page.

## 📝 Documentation

For a deep dive into the architecture, design decisions, and interview preparation questions, please read the **[Project Documentation](./Project_Documentation.md)**.

---
*Built for Madaar Solutions Technical Assessment*
