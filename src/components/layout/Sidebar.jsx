/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
// src/components/layout/Sidebar.jsx
import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import clsx from 'clsx'

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user } = useAuth()

  const menuItems = [
    { path: '/', icon: '📊', label: 'Dashboard' },
    { path: '/testcases', icon: '✅', label: 'Test Cases' },
    { path: '/bugs', icon: '🐛', label: 'Bugs' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
  ]

  return (
    <aside className={clsx(
      'fixed left-0 top-0 h-full bg-gray-900 text-white transition-all duration-300 z-20',
      isOpen ? 'w-64' : 'w-20'
    )}>
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <h1 className={clsx(
          'font-bold text-xl transition-all duration-300',
          !isOpen && 'hidden'
        )}>
          QA Test Mgmt
        </h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 rounded-lg hover:bg-gray-800 transition-colors"
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => clsx(
              'flex items-center px-4 py-3 transition-colors duration-200',
              isActive ? 'bg-primary-600' : 'hover:bg-gray-800',
              !isOpen && 'justify-center'
            )}
          >
            <span className="text-xl">{item.icon}</span>
            {isOpen && <span className="ml-3">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className={clsx(
        'absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700',
        !isOpen && 'text-center'
      )}>
        {isOpen ? (
          <div>
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            <p className="text-xs text-primary-400 mt-1 capitalize">{user?.role}</p>
          </div>
        ) : (
          <div className="text-xl">👤</div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar