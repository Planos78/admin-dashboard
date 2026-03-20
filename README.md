# Admin Dashboard

A full-featured admin dashboard built with React, Vite, and Ant Design.

## Features

- **Dashboard** -- Overview with stat cards (total users, products, orders, revenue) and recent activity
- **Users Management** -- Full CRUD operations with search, filter, add/edit via modal, and delete with confirmation
- **Products Management** -- Full CRUD with image placeholders, price, and stock management
- **Orders Management** -- Order listing with status tags and filters

## Tech Stack

- React 19
- Vite 8
- Ant Design 6
- React Router DOM
- Ant Design Icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

## Project Structure

```
src/
  data/
    mockData.js        # Mock data for users, products, orders
  pages/
    DashboardPage.jsx  # Stats overview and recent activity
    UsersPage.jsx      # User CRUD management
    ProductsPage.jsx   # Product CRUD management
    OrdersPage.jsx     # Order listing with filters
  App.jsx              # Main layout with sidebar navigation
  main.jsx             # App entry point with router
  index.css            # Global styles
```
