import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSignup = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Please enter your full name';
    if (!formData.phone) newErrors.phone = 'Please enter your phone number';
    if (!formData.email) newErrors.email = 'Please enter your email address';
    if (!formData.password) newErrors.password = 'Please enter your password';
    if (!formData.company) newErrors.company = 'Please enter your company name';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      navigate('/profile', { state: { user: formData } });
    }
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    handleSignup();
  };

  return (
    <div className="p-5 pb-10 overflow-y-auto h-full">
      <h1 className="text-text-dark font-bold text-[28px] mb-[30px] mt-5 leading-tight">
        Create your <br /> PopX account
      </h1>
      
      <form onSubmit={handlesubmit} className="flex flex-col">
        <Input 
          name="fullName"
          label="Full Name" 
          required 
          placeholder="Marry Doe" 
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />
        <Input 
          name="phone"
          label="Phone number" 
          required 
          placeholder="Marry Doe" 
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <Input 
          name="email"
          label="Email" 
          required 
          type="email"
          placeholder="Marry Doe" 
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input 
          name="password"
          label="Password" 
          required 
          type="password" 
          placeholder="Marry Doe" 
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Input 
          name="company"
          label="Company name" 
          placeholder="Marry Doe" 
          value={formData.company}
          onChange={handleChange}
          error={errors.company}
        />
        
        <div className="mb-10">
          <p className="text-text-dark font-bold text-base mb-2.5">Are you an Agency?*</p>
          <div className="flex gap-5">
              <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="agency" value="yes" checked={formData.agency === 'yes'} onChange={handleChange} 
                        className="accent-primary w-[18px] h-[18px]" />
                  <span>Yes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="agency" value="no" checked={formData.agency === 'no'} onChange={handleChange} 
                        className="accent-primary w-[18px] h-[18px]" />
                  <span>No</span>
              </label>
          </div>
        </div>
        <Button type="submit">Create Account</Button>
      </form>
    </div>
  );
};

export default Signup;
