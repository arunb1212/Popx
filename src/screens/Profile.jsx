/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import { useLocation } from 'react-router-dom';

const Profile = () => {
  const location = useLocation();
  const user = location.state?.user || {
    fullName: 'Marry Doe',
    email: 'Marry@Gmail.Com',
  };

  return (
    <div className="h-full bg-bg">
      <div className="p-[25px] bg-white flex items-center shadow-sm">
         <h2 className="text-lg m-0 font-normal text-text-dark">Account Settings</h2>
      </div>

      <div className="p-5 flex gap-5 items-start border-b border-dashed border-text-lightGrey mt-5">
         <div className="relative">
            <div className="w-[76px] h-[76px] rounded-full overflow-hidden bg-[#ddd]">
               <img src="https://i.pravatar.cc/150?img=5" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 -right-[5px] bg-primary rounded-full w-6 h-6 flex justify-center items-center border-[2px] border-white">
                <span className="text-white text-sm -mt-[2px]">📷</span>
            </div>
         </div>
         
         <div className="pt-2.5">
            <h3 className="m-0 mb-[5px] text-base font-bold text-text-dark">{user.fullName}</h3>
            <p className="m-0 text-sm text-text-dark">{user.email}</p>
         </div>
      </div>

      <div className="p-5">
         <p className="text-text-grey text-sm leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
         </p>
         <div className="border-b border-dashed border-text-lightGrey mt-5"></div>
      </div>
    </div>
  );
};

export default Profile;
