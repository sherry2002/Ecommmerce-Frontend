import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Navbar';
import Footer from './Footer';
import { useSelector, useDispatch } from 'react-redux'

const Layout = () => {
  const theme = useSelector((state) => state.theme.value)
  const location = useLocation();

  const noSidebarAndHeaderPaths = ['/register','/login'];
  const shouldShowSidebarAndHeader = !noSidebarAndHeaderPaths.includes(location.pathname);
  
  return (
    <div className={`d-flex flex-column min-vh-100 ${theme}`}>
         {
          shouldShowSidebarAndHeader && (
            <Header/>
          )
         }
        <div className={`flex-grow-1 overflow-auto ${shouldShowSidebarAndHeader ? "layout-container" : "h-100"}`}>
            <Outlet />
        </div>
      {shouldShowSidebarAndHeader && <Footer/>}
    </div>
  )
}

export default Layout;