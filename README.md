# Inventory Management System

This is a simple inventory management system built with Encore.ts, React, and PostgreSQL.

## Prerequisites

- [Node.js](https://nodejs.org/)
- [Encore.ts](https://encore.dev/)

## Getting Started

### 1. Install Dependencies

Install the frontend dependencies:

```bash
npm install
```

### 2. Run the Application

This application is composed of a backend (Encore.ts) and a frontend (React).

#### Running the Backend

The backend is powered by Encore.ts. To run the backend, use the following command:

```bash
encore run
```

This will start the Encore development dashboard, where you can see the API endpoints and interact with the service.

#### Running the Frontend

The frontend is a React application. To run the frontend, use the following command in a separate terminal:

```bash
npm start
```

This will start the React development server. You can view the application by navigating to `http://localhost:3000` in your web browser.

## Project Structure

- `encore/item/item.ts`: The Encore.ts service for managing items.
- `encore/item/migrations`: The database migrations for the `items` table.
- `src/components`: The React components for the frontend.
- `src/locales`: The translation files for `i18next`.
- `src/i18n.ts`: The configuration for `i18next`.

## How to Use

- The application will display a list of items.
- You can add a new item by clicking the "Add Item" button.
- You can edit or delete an existing item from the list.
- The application supports both English and Indonesian. You can switch the language by changing your browser's language settings.
