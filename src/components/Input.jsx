import React from 'react';

const Input = ({ label, type = 'text', placeholder, required = false, error, ...props }) => {
  return (
    <div className="relative mb-6">
      {label && (
        <label
          className={`absolute -top-[9px] left-3 bg-bg px-1 text-[13px] font-medium z-10 ${error ? 'text-error' : 'text-primary'}`}
        >
          {label}{required && <span className={error ? 'text-error' : 'text-error'}>*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className={`w-full p-[12px] px-[14px] rounded-md border text-sm text-text-dark bg-transparent outline-none transition-colors ${error ? 'border-error' : 'border-text-lightGrey focus:border-primary'}`}
        {...props}
      />
      {error && (
        <span className="block text-error text-[11px] mt-1 text-right">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
