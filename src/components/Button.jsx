import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  let variantClasses = 'bg-primary text-white hover:bg-primary-dark';
  
  if (variant === 'light') {
    variantClasses = 'bg-primary-light text-text-dark hover:bg-opacity-90';
  } else if (variant === 'grey') {
    variantClasses = 'bg-text-lightGrey text-white hover:bg-text-grey';
  }

  return (
    <button 
      className={`w-full py-[14px] px-6 rounded-md border border-transparent font-bold text-base transition-all duration-200 text-center ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
