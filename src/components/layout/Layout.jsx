/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Add this for debugging
  console.log('Layout rendering, sidebarOpen:', sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="bg-red-100 p-2 mb-4 rounded">
            Debug: Layout is rendering. If you see this, layout works!
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;