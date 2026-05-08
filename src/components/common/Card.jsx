/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
// src/components/common/Card.jsx
import React from 'react'
import clsx from 'clsx'

const Card = ({ children, className, hover = false }) => {
  return (
    <div className={clsx(
      'bg-white rounded-lg shadow-md overflow-hidden',
      hover && 'transition-transform duration-200 hover:shadow-lg hover:-translate-y-1',
      className
    )}>
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className }) => (
  <div className={clsx('px-6 py-4 border-b border-gray-200', className)}>
    {children}
  </div>
)

export const CardBody = ({ children, className }) => (
  <div className={clsx('px-6 py-4', className)}>
    {children}
  </div>
)

export const CardFooter = ({ children, className }) => (
  <div className={clsx('px-6 py-4 bg-gray-50 border-t border-gray-200', className)}>
    {children}
  </div>
)

export default Card