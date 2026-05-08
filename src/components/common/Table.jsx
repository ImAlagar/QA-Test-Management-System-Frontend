/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
// src/components/common/Table.jsx
import React from 'react'
import clsx from 'clsx'

const Table = ({ children, className }) => {
  return (
    <div className="overflow-x-auto shadow-md rounded-lg">
      <table className={clsx('min-w-full bg-white', className)}>
        {children}
      </table>
    </div>
  )
}

export const TableHead = ({ children }) => (
  <thead className="bg-gray-50 border-b border-gray-200">
    <tr>
      {children}
    </tr>
  </thead>
)

export const TableHeader = ({ children, className }) => (
  <th className={clsx('px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider', className)}>
    {children}
  </th>
)

export const TableBody = ({ children }) => (
  <tbody className="divide-y divide-gray-200">
    {children}
  </tbody>
)

export const TableRow = ({ children, className, onClick }) => (
  <tr className={clsx(
    'hover:bg-gray-50 transition-colors duration-150',
    onClick && 'cursor-pointer',
    className
  )} onClick={onClick}>
    {children}
  </tr>
)

export const TableCell = ({ children, className }) => (
  <td className={clsx('px-6 py-4 whitespace-nowrap text-sm text-gray-900', className)}>
    {children}
  </td>
)

export default Table