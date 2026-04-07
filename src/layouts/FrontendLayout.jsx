import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav_bar from '../pages/frontend/Nav_bar';

export default function FrontendLayout() {
  return (
    <>
      <Nav_bar />
      <Outlet />
    </>
  );
}
