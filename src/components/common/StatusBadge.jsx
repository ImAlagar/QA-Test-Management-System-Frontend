/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
// src/components/common/StatusBadge.jsx
import React from 'react'
import clsx from 'clsx'

const statusConfig = {
  // Test case statuses
  passed: { color: 'success', label: 'Passed' },
  failed: { color: 'error', label: 'Failed' },
  pending: { color: 'warning', label: 'Pending' },
  blocked: { color: 'error', label: 'Blocked' },
  
  // Bug statuses
  open: { color: 'warning', label: 'Open' },
  'in-progress': { color: 'info', label: 'In Progress' },
  resolved: { color: 'success', label: 'Resolved' },
  closed: { color: 'secondary', label: 'Closed' },
  
  // Severity
  critical: { color: 'error', label: 'Critical' },
  high: { color: 'warning', label: 'High' },
  medium: { color: 'info', label: 'Medium' },
  low: { color: 'success', label: 'Low' },
  
  // Priority
  urgent: { color: 'error', label: 'Urgent' },
}

const colorStyles = {
  success: 'bg-green-100 text-green-800',
  error: 'bg-red-100 text-red-800',
  warning: 'bg-yellow-100 text-yellow-800',
  info: 'bg-blue-100 text-blue-800',
  secondary: 'bg-gray-100 text-gray-800',
}

const StatusBadge = ({ status, type = 'status' }) => {
  const config = statusConfig[status] || { color: 'secondary', label: status }
  
  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      colorStyles[config.color]
    )}>
      {config.label}
    </span>
  )
}

export default StatusBadge