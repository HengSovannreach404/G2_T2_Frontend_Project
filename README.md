# Run Top-Up

A modern React + Vite frontend for a game top-up and recharge platform, featuring a customer-facing storefront and an admin dashboard.

## Overview

This project includes:

- A responsive public storefront with home, about, product, contact, register, and login pages.
- An admin dashboard with analytics, user and transaction summaries, game management, and notifications.
- Client-side navigation powered by React Router DOM.
- Tailwind CSS styling and reusable UI components.
- Local mock storage for dashboard data and transaction state.

## Features

### Frontend

- Landing page with instant top-up messaging and call-to-action.
- Product page to browse available game top-up services.
- Contact form and company information.
- Register and login screens for customer authentication flow.

### Admin Dashboard

- Overview dashboard with KPI cards and recent transaction list.
- Users view with top user summaries.
- Transactions view for monitoring payment history.
- Games management area for top-up offerings.
- Notifications management for admin alerts.
- Protected admin routing via `ProtectedRoute`.

## Tech Stack

- React 19
- Vite 4 / Vite 8
- React Router DOM 7
- Tailwind CSS 4
- Lucide React icons
- Recharts for data visualization
- html2canvas
- ESLint with React hooks support

## Project Structure

- `src/App.jsx` — application routes and layout composition
- `src/main.jsx` — app entry point
- `src/layouts/FrontendLayout.jsx` — public page wrapper with navigation
- `src/layouts/AdminLayout.jsx` — admin dashboard wrapper with sidebar
- `src/pages/frontend/` — public-facing pages
- `src/pages/admin/` — dashboard pages
- `src/components/` — reusable UI building blocks
- `src/data/storage.js` — mock localStorage data provider
- `src/context/NotificationsContext.jsx` — toast and notification state

## Getting Started

### Install dependencies

```bash
npm install
```

### Run in development mode

```bash
npm run dev
```

Open the local Vite URL shown in the terminal.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Lint the project

```bash
npm run lint
```

## Notes

- Admin dashboard data is seeded from `src/data/storage.js` and persisted in browser `localStorage`.
- This is a frontend-only implementation with mock storage; backend integration will require API endpoints and authentication.

## License

This project is currently private and configured as a local frontend prototype.
