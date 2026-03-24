import React from 'react';
import { Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { adminCustomHook } from '../helpers/GlobalApis';
import Loading from './Loading';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const {loadAdminApi} = adminCustomHook();
    const user = useSelector((state) => state.user.value);
    const cookies = "sdjhjdjhd";
    const role = "admin";
    
    useEffect(()=>{
        loadAdminApi();
    },[role])

    if(!cookies){
       return <Navigate to="/login" />;
    }
    if (allowedRoles && !allowedRoles.includes(role)) {
        return <Navigate to="/not-authorized" />; 
    }
    return( 
    <> 
        <Loading/>
        {children}
    </>
    )
};


export default ProtectedRoute;