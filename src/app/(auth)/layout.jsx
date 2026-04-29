import Navbar from '@/components/navbar';
import React from 'react';
import { montserrat } from '../layout';
import { ToastContainer } from 'react-toastify';
const AuthLayout = ({children}) => {
    return (
        <div className={`${montserrat.className}`}>
            <Navbar />
            {children}
            <ToastContainer />
        </div>
    );
};

export default AuthLayout;