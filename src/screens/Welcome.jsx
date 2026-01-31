/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="p-5 flex flex-col justify-end h-full pb-10">
      <h1 className="text-text-dark font-bold text-[28px] mb-2.5">Welcome to PopX</h1>
      <p className="text-text-grey mb-[30px] text-lg leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      
      <Button onClick={() => navigate('/signup')} className="mb-2.5">Create Account</Button>
      <Button variant="light" onClick={() => navigate('/signin')}>Already Registered? Login</Button>
    </div>
  );
};

export default Welcome;
