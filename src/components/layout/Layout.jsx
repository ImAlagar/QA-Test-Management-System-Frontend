/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  LayoutDashboard,
  Bug,
  ClipboardList,
  Settings,
  Menu,
  X,
  LogOut,
  UserCircle2,
  Bell,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Test Cases",
    path: "/test-cases",
    icon: ClipboardList,
  },
  {
    name: "Bugs",
    path: "/bugs",
    icon: Bug,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* SIDEBAR */}
      <aside
        className={`
          fixed lg:static top-0 left-0 z-50
          h-screen w-72 bg-gray-900 text-white
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
          <div>
            <h1 className="text-2xl font-bold">
              QA Admin
            </h1>

            <p className="text-sm text-gray-400">
              Test Management
            </p>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* User */}
        <div className="px-6 py-5 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 rounded-full p-2">
              <UserCircle2 size={30} />
            </div>

            <div>
              <h3 className="font-semibold">
                {user?.name}
              </h3>

              <p className="text-sm text-gray-400">
                {user?.role}
              </p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-800 text-gray-300"
                  }
                `}
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="
              w-full flex items-center justify-center gap-2
              bg-red-500 hover:bg-red-600
              px-4 py-3 rounded-xl
              transition-all duration-200
            "
          >
            <LogOut size={18} />

            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        {/* NAVBAR */}
        <header className="bg-white shadow-sm border-b px-6 py-4 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden"
              onClick={() =>
                setSidebarOpen(true)
              }
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {menuItems.find(
                  (m) =>
                    m.path === location.pathname
                )?.name || "Dashboard"}
              </h2>

              <p className="text-sm text-gray-500">
                Welcome back, {user?.name}
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-5">
            {/* Notifications */}
            <button className="relative">
              <Bell size={22} />

              <span
                className="
                  absolute -top-1 -right-1
                  bg-red-500 text-white text-xs
                  rounded-full w-5 h-5
                  flex items-center justify-center
                "
              >
                3
              </span>
            </button>

            {/* Profile */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <h4 className="font-semibold text-sm">
                  {user?.name}
                </h4>

                <p className="text-xs text-gray-500">
                  {user?.email}
                </p>
              </div>

              <div className="bg-blue-500 text-white p-2 rounded-full">
                <UserCircle2 size={28} />
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;