import React, { useState } from 'react'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { useSelector } from 'react-redux';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from './component/Layout';
import ProtectedRoute from './component/ProtectedRoute';
import Error from './pages/Error';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import './App.css'
import SignUp from './pages/SignUp';
import AdminPage from './pages/Admin';
import CategoryPage from './pages/CategoryPage';
import CartPage from './pages/CartPage';
import PurchaseSuccessPage from './pages/PurchaseSuccessPage';
import PurchaseCancelPage from './pages/PurchaseCancelPage';

function App() {
  const theme = useSelector((state) => state.theme.value)
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,  // Use Layout as the base component
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />
         
        },
        {
          path: 'login',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <Login />
            </ProtectedRoute>
          ),
        },
        {
          path: 'register',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <SignUp />
            </ProtectedRoute>
          ),
        },
        {
          path: 'admin',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminPage />
            </ProtectedRoute>
          ),
        },
        {
          path: 'category/:category',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <CategoryPage />
            </ProtectedRoute>
          ),
        },
        {
          path: 'cart',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <CartPage />
            </ProtectedRoute>
          ),
        },
        {
          path: 'purchase-success',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <PurchaseSuccessPage />
            </ProtectedRoute>
          ),
        },
        {
          path: 'purchase-cancel',
          element: (
            <ProtectedRoute allowedRoles={['admin']}>
              <PurchaseCancelPage />
            </ProtectedRoute>
          ),
        },
        
      ],
    }
  ]);


  return (
    <>
      <ToastContainer 
        position="bottom-center"
        autoClose={4000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme={theme === "dark-theme" ? "dark" : "light"}
      />
      <RouterProvider router={router} />
    </>
  )
}

export default App
