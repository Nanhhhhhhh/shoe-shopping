# BetterShoe E-Commerce Application

A modern, full-stack e-commerce platform built with **React** (Frontend) and **Spring Boot** (Backend). This application provides a seamless shopping experience for users and a comprehensive dashboard for administrators to manage products, users, and orders.

## 🚀 Features

### User Features

- **Browse Products:** Filter by category (Men, Women, Sport, Casual), brand, and price.
- **Product Details:** View detailed product information, images, and reviews.
- **Shopping Cart:** Add items, adjust quantities, and view total cost.
- **Order Placement:** Secure checkout process with order confirmation.
- **User Accounts:** Register, login, and manage profile information.
- **Order History:** View past orders and their status.
- **Notifications:** Real-time notifications for order updates (Confirmed, Delivered, etc.).
- **Saved Items:** Wishlist functionality to save favorite shoes.

### Admin/Manager Features

- **Dashboard:** Overview of key metrics.
- **Product Management:** Add, edit, and delete products (shoes).
- **Order Management:**
  - View all orders with status filters (New, Pending, Delivered, Rejected).
  - Confirm new orders.
  - Mark orders as delivered.
  - Reject invalid orders.
- **User Management:** View and manage registered users.

## 🛠 Technology Stack

### Frontend

- **React.js:** Component-based UI library.
- **Redux:** State management for user sessions and cart data.
- **React Router:** Client-side routing.
- **Axios / Fetch API:** HTTP client for API requests.
- **CSS3:** Custom styling with responsive design.

### Backend

- **Java Spring Boot:** Robust backend framework.
- **Spring Security:** JWT-based authentication and authorization.
- **Spring Data JPA:** Hibernate-based ORM for database interactions.
- **MySQL:** Relational database management system.
- **Maven:** Dependency management.

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) & **npm**
- **Java JDK** (v17 or higher)
- **Maven**
- **MySQL Server**

## 📦 Installation & Setup

### 1. Database Setup

1.  Open your MySQL client (e.g., Workbench, phpMyAdmin).
2.  Create a new database named `bettershoe`.
    ```sql
    CREATE DATABASE bettershoe;
    ```
3.  (Optional) The application is configured with `spring.jpa.hibernate.ddl-auto=update`, so tables will be created automatically upon the first run.

### 2. Backend Setup (Spring Boot)

1.  Navigate to the backend directory:
    ```bash
    cd backend_spring
    ```
2.  Configure the database connection in `src/main/resources/application.properties`:
    ```properties
    spring.datasource.url=jdbc:mysql://localhost:3306/bettershoe
    spring.datasource.username=YOUR_DB_USERNAME
    spring.datasource.password=YOUR_DB_PASSWORD
    ```
3.  Run the application:
    ```bash
    mvn spring-boot:run
    ```
    The backend server will start on `http://localhost:8080`.

### 3. Frontend Setup (React)

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm start
    ```
    The application will open in your browser at `http://localhost:3000`.

## 🔑 Usage

### Default Roles

- **User:** Standard access to browse and shop.
- **Admin:** Access to the dashboard (`/admins/dashboard`) to manage the platform.

### API Endpoints (Key Examples)

- `POST /api/users/login` - Authenticate user.
- `POST /api/users/register` - Register new user.
- `GET /api/shoes` - Fetch all products.
- `POST /api/carts/store` - Place an order.
- `PUT /api/carts/{id}/confirm` - Confirm an order (Admin).
- `GET /api/notifications/user/{id}` - Get user notifications.

## 📂 Project Structure

```
bettershoe-react-laravel/
├── backend_spring/       # Spring Boot Backend
│   ├── src/main/java/    # Java Source Code
│   │   ├── controller/   # REST Controllers
│   │   ├── model/        # JPA Entities
│   │   ├── repository/   # Data Access Layer
│   │   ├── security/     # JWT & Security Config
│   │   └── service/      # Business Logic
│   └── src/main/resources/ # Config & Static Resources
│
├── frontend/             # React Frontend
│   ├── src/
│   │   ├── components/   # Reusable UI Components
│   │   ├── pages/        # Main Page Views
│   │   ├── redux/        # State Management
│   │   └── storage/      # CSS & Assets
│   └── public/           # Static Assets
│
└── README.md             # Project Documentation
```

## 🤝 Contributing

1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

Developed with ❤️ by [Your Name/Team]
