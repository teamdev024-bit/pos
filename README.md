# POS System

An offline-first Point of Sale (POS) system designed for Android devices. The system helps physical retail shops manage sales, products, inventory, receipts, and business reports, even without an internet connection.

## Project Overview

This project consists of an Android mobile application and a REST API backend.

The mobile application handles daily shop operations, while the backend manages centralized data, authentication, reporting, and synchronization.

### Key Objectives

- Support offline sales and checkout.
- Manage products, categories, and inventory.
- Track sales transactions and payment records.
- Generate receipts and business reports.
- Synchronize offline data with the backend.
- Provide secure access for administrators and staff.

## Technology Stack

### Mobile Application

- React Native
- Expo
- TypeScript
- SQLite
- Zustand
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- MySQL
- mysql2
- Zod
- JWT Authentication

### Development Tools

- Visual Studio Code
- Git & GitHub
- Postman
- XAMPP

## Project Structure

```text
pos/
├── README.md
├── .gitignore
├── .editorconfig
├── package.json
│
├── docs/
│   ├── system-architecture.md
│   ├── database-design.md
│   └── api-documentation.md
│
├── mobile/
│   ├── assets/
│   ├── App.tsx
│   ├── app.json
│   ├── package.json
│   └── src/
│       ├── db/
│       ├── sync/
│       ├── api/
│       ├── auth/
│       ├── screens/
│       ├── components/
│       ├── services/
│       ├── store/
│       └── utils/
│
└── backend/
    ├── sql/
    └── src/
        ├── config/
        ├── db/
        ├── middleware/
        ├── routes/
        ├── controllers/
        ├── services/
        ├── jobs/
        ├── utils/
        ├── app.ts
        └── server.ts
```

## Core Features

### 1. Dashboard

- Display daily sales summaries.
- Show total revenue and transaction counts.
- Monitor inventory statistics.
- Display business performance.

### 2. Product Management

- Add, edit, and delete products.
- Organize products by categories.
- Manage product prices and details.
- Search and filter products.

### 3. Inventory Management

- Track available stock quantities.
- Record stock additions and reductions.
- Monitor low-stock products.
- Maintain inventory movement history.

### 4. POS Checkout

- Add products to the shopping cart.
- Update product quantities.
- Calculate subtotals and totals.
- Process cash and other supported payment methods.
- Complete sales transactions.

### 5. Receipts

- Generate sales receipts.
- View transaction history.
- Support receipt printing.

### 6. Reports

- Daily, weekly, and monthly sales reports.
- Revenue summaries.
- Product sales reports.
- Inventory reports.

### 7. Offline-First Support

- Store data locally using SQLite.
- Allow checkout without internet access.
- Queue offline transactions.
- Synchronize data when internet access returns.
- Handle synchronization conflicts.

### 8. Authentication & Security

- Secure login system.
- Administrator and staff roles.
- Role-based access control.
- Password hashing and protected API endpoints.

## System Architecture

```text
          Android Device
                |
                v
       React Native + Expo
                |
          Application
                |
       +--------+--------+
       |                 |
       v                 v
   SQLite DB        REST API Client
   (Local Data)          |
                         |
                    Internet
                         |
                         v
                  Express Backend
                         |
                         v
                    MySQL DB
```

The application follows an offline-first architecture. Local data is used for daily operations, while the backend provides centralized storage and synchronization.

## Getting Started

### Prerequisites

Install the following tools:

- Node.js
- npm
- MySQL or XAMPP
- Expo Go (Android)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Ezio222222/pos.git
cd pos
```

### 2. Setup Mobile Application

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code using Expo Go on your Android device.

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=pos_db
```

Configure these values according to your MySQL installation.

Start the backend development server:

```bash
npm run dev
```

### 4. Test Backend

Open:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "POS API is running!"
}
```

## Development Roadmap

- [x] Create GitHub repository.
- [x] Initialize Expo mobile application.
- [x] Configure backend foundation.
- [ ] Configure MySQL database.
- [ ] Design database schema.
- [ ] Implement authentication.
- [ ] Implement product and category management.
- [ ] Implement inventory management.
- [ ] Implement POS checkout.
- [ ] Implement sales and payment management.
- [ ] Implement receipt generation and printing.
- [ ] Implement business reports.
- [ ] Implement offline-first database operations.
- [ ] Implement data synchronization.
- [ ] Testing and deployment.

## Project Documentation

Additional technical documentation will be maintained in the `docs/` directory.

- [System Architecture](docs/system-architecture.md)
- [Database Design](docs/database-design.md)
- [API Documentation](docs/api-documentation.md)

## Project Status

**Status:** Initial Development

The project is currently in its foundation and setup phase. Features will be implemented incrementally.

## License

This project is currently under development. License details will be added later.
