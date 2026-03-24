import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, ArrowRight, Loader } from "lucide-react";
import { toast } from "react-toastify";
import { useLoginMutation } from '../redux/services/userAPi';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/slice/userSlice';
import Cookies from "universal-cookie";

const Login = () => {
  const cookies = new Cookies();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    const response = await login(formData);
    const {access_token, ...user} = response.data;
    const cookie = {
      _user: access_token.slice(0, 8),
      sbb: access_token.slice(8, 10),
      frr: access_token.slice(10, 13),
      xss: access_token.slice(13),
    };
    
    let date = new Date();
    date.setFullYear(date.getDay() + 7);
    
    cookies.set("_user", cookie._user, {
      path: "/",
      expires: date,
      sameSite: "lax",
    });
    cookies.set("sbb", cookie.sbb, {
      path: "/",
      expires: date,
      sameSite: "lax",
    });
    cookies.set("frr", cookie.frr, {
      path: "/",
      expires: date,
      sameSite: "lax",
    });
    cookies.set("xss", cookie.xss, {
      path: "/",
      expires: date,
      sameSite: "lax",
    });
    console.log("abcd4",cookies,user);
    toast.success("Logged in successfully");
    navigate("/admin")
    dispatch(setUser(user));
  };

  return (
    <div className="d-flex flex-column justify-content-center py-5 px-3">
      {/* Motion Header */}
      <motion.div
        className="text-center mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="fw-bold text-success">Create your account</h2>
      </motion.div>

      {/* Motion Form Container */}
      <motion.div
        className="mx-auto mt-4"
        style={{ maxWidth: "400px" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="card text-white shadow">
          <div className="card-body">
            {/* Form */}
            <form onSubmit={(e)=>handleSubmit(e)} className="mb-3">
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <Mail size={20} />
                  </span>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <Lock size={20} />
                  </span>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control bg-secondary"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success w-100 d-flex align-items-center justify-content-center"
              >
                {false ? (
                  <>
                    <Loader className="me-2" size={20} aria-hidden="true" />
                    Loading...
                  </>
                ) : (
                  <>
                    <LogIn className="me-2" size={20} aria-hidden="true" />
                    Login
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-muted">
              Not a member?{" "}
              <Link to="/register" className="text-success text-decoration-none">
                Sign up now <ArrowRight size={16} />
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
