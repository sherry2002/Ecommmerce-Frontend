
import React, { useState } from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ShoppingCart, UserPlus, LogIn, LogOut, Sun, Moon } from "lucide-react";
import { useSelector, useDispatch } from 'react-redux'
import { toggle } from '../redux/slice/themeSlice';

const CustomNavbar = () => {
    const theme = useSelector((state) => state.theme.value)
    const dispatch = useDispatch()
    const isAdmin = false;
    const user = false;
    const cart = [1, 2, 3];
    const [expanded, setExpanded] = useState(false);

  return (
    <Navbar expanded={expanded} expand="md" fixed="top" className={`custom-height-60 bg-opacity-90 border-bottom border-success backdrop-blur-md ${theme}`}>
      <div className="container-fluid p-0">
            <Navbar.Brand as={Link} to="/" className="text-success fw-bold fs-4 ms-3">
            E-Commerce
            </Navbar.Brand>
            <button
                className={`me-3 navbar-toggler ${theme}`}
                onClick={() => setExpanded(expanded ? false : 'expanded')}
                aria-controls="navbar-nav"
                aria-expanded={expanded ? true : false}
            >
                <div className="line" />
                <div className="line" />
                <div className="line" />
            </button>
            <Navbar.Collapse className={`${theme} navbar-collapse-custom justify-content-end align-items-center m-0 me-md-3`} id="navbar-nav">
            <Nav className="ms-auto d-flex align-items-center gap-3 px-2">
            <Link to="/" className="text-decoration-none hover-emerald">
                Home
            </Link>

            <button
            onClick={()=>dispatch(toggle())}
            className="flex items-center justify-center border-0 p-2 rounded-full transition bg-transparent"
            aria-label="Toggle theme"
            >
                {theme === "light-theme" ? <Sun className="text-yellow" size={20} /> : <Moon className="text-white" size={20} />}
            </button>

            {user && (
                <Link to="/cart" className="position-relative text-light text-decoration-none hover-emerald d-flex align-items-center">
                    <ShoppingCart className="me-1" size={20} />
                    <span className="d-none d-sm-inline">Cart</span>
                    {cart.length > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                        {cart.length}
                    </span>
                    )}
                </Link>
            )}

            {user ? (
                <button className="btn btn-secondary d-flex align-items-center">
                    <LogOut size={18} />
                    <span className="d-none d-sm-inline ms-2">Log Out</span>
                </button>
                ) : (
                <>
                    <Link to="/signup" className="btn btn-success d-flex align-items-center me-2">
                    <UserPlus className="me-2" size={18} />
                    Sign Up
                    </Link>
                    <Link to="/login" className="btn btn-secondary d-flex align-items-center">
                    <LogIn className="me-2" size={18} />
                    Login
                    </Link>
                </>
            )}
            </Nav>
            </Navbar.Collapse>
        </div>
    </Navbar>
  );
};

export default CustomNavbar;


