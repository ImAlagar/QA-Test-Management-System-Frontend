/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react';

const STATUS_CONFIG = {
  // Test case statuses
  passed: { color: 'bg-green-100 text-green-800', label: 'Passed', icon: '✓' },
  failed: { color: 'bg-red-100 text-red-800', label: 'Failed', icon: '✗' },
  pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending', icon: '⏳' },
  blocked: { color: 'bg-gray-100 text-gray-800', label: 'Blocked', icon: '🚫' },
  
  // Bug statuses
  open: { color: 'bg-red-100 text-red-800', label: 'Open', icon: '🔴' },
  'in-progress': { color: 'bg-blue-100 text-blue-800', label: 'In Progress', icon: '🔄' },
  resolved: { color: 'bg-green-100 text-green-800', label: 'Resolved', icon: '✅' },
  closed: { color: 'bg-gray-100 text-gray-800', label: 'Closed', icon: '✔️' },
  
  // Bug severity
  critical: { color: 'bg-red-100 text-red-800', label: 'Critical', icon: '⚠️' },
  high: { color: 'bg-orange-100 text-orange-800', label: 'High', icon: '⬆️' },
  medium: { color: 'bg-yellow-100 text-yellow-800', label: 'Medium', icon: '➡️' },
  low: { color: 'bg-green-100 text-green-800', label: 'Low', icon: '⬇️' },
};

const StatusBadge = ({ status, type = 'status' }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      <span className="mr-1">{config.icon}</span>
      {config.label}
    </span>
  );
};

export default StatusBadge;