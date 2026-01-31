/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Signin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
    const [errors, setErrors] = useState({});
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    console.log(newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(formData);
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-text-dark font-bold text-[28px] mb-2.5 mt-5 leading-tight">
        Signin to your <br /> PopX account
      </h1>
      <p className="text-text-grey mb-[30px] text-lg leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      
      <Input label="Email Address" name="email" onChange={handleChange} placeholder="Enter email address" error={errors.email} />
      <Input label="Password" type="password" name="password" onChange={handleChange} placeholder="Enter password" error={errors.password} />
      
      <Button variant="primary" onClick={handleSubmit}>Login</Button> 
    </div>
  );
};

export default Signin;
