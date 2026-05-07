/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react';

const StatsCard = ({ title, value, icon: Icon, color, change }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 flex items-center ${
              change.startsWith('+') ? 'text-green-600' : 'text-red-600'
            }`}>
              {change}
              <span className="text-gray-500 ml-1">from last month</span>
            </p>
          )}
        </div>
        <div className={`bg-gradient-to-r ${color} p-3 rounded-full shadow-lg`}>
          <Icon className="text-white text-2xl" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;