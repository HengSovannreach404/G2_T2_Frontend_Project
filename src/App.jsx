import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './components/ui/Toast';
import { NotificationsProvider } from './context/NotificationsContext';

// Layouts
import FrontendLayout from './layouts/FrontendLayout';
import AdminLayout from './layouts/AdminLayout';

// Frontend Pages
import Home from './pages/frontend/Home';
import About from './pages/frontend/About';
import ProductPage from './pages/frontend/product';
import Contact from './pages/frontend/Contact';
import Register from './pages/frontend/register';
import Login from './pages/frontend/login';

// Components
import ProtectedRoute from './components/ProtectedRoute';

// Admin Dashboard Pages
import DashboardPage from './pages/admin/DashboardPage';
import UsersPage from './pages/admin/UsersPage';
import TransactionsPage from './pages/admin/TransactionsPage';
import GamesPage from './pages/admin/GamesPage';
import NotificationsPage from './pages/admin/NotificationsPage';

function App() {
  return (
    <BrowserRouter>
      <NotificationsProvider>
        <ToastProvider>
          <Routes>
            {/* Frontend Routes */}
            <Route element={<FrontendLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/product" element={<ProductPage />} /> 
              <Route path="/contact" element={<Contact />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
            </Route>

            {/* Admin Dashboard Routes */}
            <Route path="/admin" element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="transactions" element={<TransactionsPage />} />
                <Route path="games" element={<GamesPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
              </Route>
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </NotificationsProvider>
    </BrowserRouter>
  );
}

export default App;
