# Digital Arboretum Marketplace - Setup Guide

This is a full-stack Farmer-to-Consumer marketplace with Mandi Price integration.

## 🚀 Option 1: Run with Docker (Recommended)

The easiest way to get everything running (including the database) is using Docker Compose.

1.  **Start the services**:
    ```bash
    docker-compose up --build
    ```
2.  **Access the applications**:
    *   **Frontend**: [http://localhost:3000](http://localhost:3000)
    *   **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)

---

## 🛠️ Option 2: Local Development (Manual)

If you prefer to run the components separately without Docker, follow these steps:

### 1. Prerequisites
*   Install **Node.js** (v18+)
*   Install and run **PostgreSQL**
*   Create a database named `farm_db`

### 2. Backend Setup
1.  **Navigate to server**:
    ```bash
    cd server
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure environment**:
    *   Edit `.env` and ensure `DATABASE_URL` matches your local Postgres credentials.
4.  **Run migrations & generate client**:
    ```bash
    npx prisma db push
    npx prisma generate
    ```
5.  **Start the server**:
    ```bash
    npm run dev  # or node src/index.js
    ```

### 3. Frontend Setup
1.  **Navigate to client**:
    ```bash
    cd client
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the development server**:
    ```bash
    npm run dev
    ```
4.  **Access**: [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

---

## 🌾 Features Implemented
*   **Real-time Mandi Price Sync**: Automatically fetches and caches market prices daily.
*   **Dynamic Product Listing**: React components connected to the backend.
*   **JWT Authentication**: Secure login/signup system for Farmers and Consumers.
*   **Responsive UI**: Mobile-first design based on the "Digital Arboretum" aesthetic.
