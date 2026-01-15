import React from 'react';

const Toast = ({ show, message, type }) => {
  if (!show) return null;

  const typeStyles = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500'
  };

  return (
    <div className={`fixed top-5 right-5 px-6 py-4 rounded-lg shadow-xl z-50 max-w-md font-medium text-white animate-slide-in ${typeStyles[type]} md:top-5 md:right-5 md:left-auto md:max-w-md sm:top-2 sm:right-2 sm:left-2 sm:max-w-none`}>
      <span>{message}</span>
    </div>
  );
};

export default Toast;
