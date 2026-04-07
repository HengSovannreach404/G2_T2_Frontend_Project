import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';

export default function AdminLayout() {
  return (
    <div className={`flex min-h-screen ${theme.surface.page} ${theme.surface.text}`}>
      <Sidebar />
      <main className="flex-1 p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
