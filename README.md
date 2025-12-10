# Madaar Solutions Internal Ticketing System

A comprehensive ticketing system built with Django (Backend) and React (Frontend) for Madaar Solutions. This system allows employees to submit support tickets and admins to manage them with a modern, responsive interface.

## 🚀 Features

*   **Authentication:** Secure JWT-based authentication with role-based access (Admin/User).
*   **Ticket Management:** Create, view, update, and delete tickets.
*   **File Attachments:** Support for file uploads (integrated with Cloudinary).
*   **Dashboard:** Interactive dashboard with statistics and charts.
*   **Real-time Chat:** Integrated Tawk.to widget for live support.
*   **Responsive Design:** Built with Tailwind CSS and Shadcn/ui for a premium look and feel.
*   **Search & Filtering:** Advanced filtering by status, category, priority, and search functionality.

## 🛠️ Tech Stack

*   **Backend:** Django, Django REST Framework, SimpleJWT, SQLite (Dev), Cloudinary Storage.
*   **Frontend:** React, Vite, Tailwind CSS, Shadcn/ui, Framer Motion, Recharts, Axios.

## 📂 Project Structure

```
madaar-ticketing-system/
├── backend/                 # Django Backend
│   ├── config/             # Project settings
│   ├── accounts/           # User authentication & management
│   ├── tickets/            # Ticket logic & API
│   ├── requirements.txt    # Python dependencies
│   └── manage.py
└── frontend/               # React Frontend
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── pages/          # Application pages
    │   ├── context/        # Auth context
    │   └── services/       # API integration
    ├── package.json        # Node dependencies
    └── vite.config.js
```

## ⚙️ Setup Instructions

### Prerequisites

*   Python 3.8+
*   Node.js 16+
*   Cloudinary Account (for file uploads)
*   Tawk.to Account (for chat widget)

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  Create and activate a virtual environment:
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4.  Configure Environment Variables:
    Create a `.env` file in the `backend` directory with the following content:
    ```env
    DEBUG=True
    SECRET_KEY=your-secret-key-here
    ALLOWED_HOSTS=localhost,127.0.0.1
    
    # Cloudinary Credentials (Required for file uploads)
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    ```

5.  Run Migrations:
    ```bash
    python manage.py migrate
    ```

6.  Create a Superuser (Admin):
    ```bash
    python manage.py createsuperuser
    ```
    Follow the prompts to set a username (e.g., `admin`) and password.

7.  Run the Server:
    ```bash
    python manage.py runserver
    ```
    The backend will be available at `http://localhost:8000`.

### 2. Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Configure Tawk.to (Chat):
    *   Open `src/components/TawkMessenger.jsx`.
    *   Replace the `s1.src` URL with your own Tawk.to widget URL.

4.  Run the Development Server:
    ```bash
    npm run dev
    ```
    The frontend will be available at `http://localhost:5173`.

## 🧪 How to Test

### API Testing
You can test the APIs using the built-in Swagger documentation:
1.  Ensure backend is running.
2.  Visit `http://localhost:8000/swagger/` or `http://localhost:8000/redoc/`.

### Chat Integration
1.  Open the frontend application.
2.  The Tawk.to chat widget should appear in the bottom right corner.
3.  You can interact with it as a visitor. Log in to your Tawk.to dashboard to reply.

### Admin Features (Update Status)
1.  Log in with the superuser account created earlier.
2.  Navigate to the **Dashboard** or **Tickets** page.
3.  Click on any ticket to view details.
4.  As an admin, you will see a dropdown to update the ticket status (New -> Under Review -> Resolved).
5.  You can also see internal comments and manage users.

## 🎨 Design Template
The frontend design is a custom implementation using **Shadcn/ui** and **Tailwind CSS**, inspired by modern enterprise SaaS applications. No external template was downloaded; it was built from scratch using these libraries.

## 📝 Submission
*   **GitHub Repository:** [Link to your repo]
*   **Live Demo:** (Optional)

---
*Built for Madaar Solutions Technical Assessment*
