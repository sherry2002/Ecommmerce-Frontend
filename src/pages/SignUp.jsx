import React, { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Mail, Lock, User, ArrowRight, Loader, Shield } from "lucide-react";
import { customStyle } from "../helpers/Function.jsx";
import { motion } from "framer-motion";
import {axiosReq} from '../lib/axios';
import { toast } from "react-toastify";
import Select from "react-select";
import makeAnimated from "react-select/animated";
import { useSelector } from 'react-redux';

const roles = [{id:1, name:"admin"}, {id:2, name:"manager"}, {id:3, name:"customer"}];

const SignUp = () => {
  const theme = useSelector((state) => state.theme.value)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: roles[2],
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword){
        toast.success("The passwords you entered do not match. Please check and try again");
    }

    axiosReq.post(url,formData).then((res) => {
        console.log("abcd44",res);
        toast.success("Logged in successfully");
    }).catch((err) => {toast.error("Please try again")});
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
                <label htmlFor="name" className="form-label">
                  Full name
                </label>
                <div className="input-group">
                  <span className="input-group-text text-light">
                    <User size={20} />
                  </span>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-control"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <div className="input-group">
                  <span className="input-group-text text-light">
                    <Mail size={20} />
                  </span>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-control text-light"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="role" className="form-label">
                  Select Role
                </label>
                <div className="input-group w-100">
                  <span className="input-group-text text-light">
                    <Shield size={20} />
                  </span>
                  <Select
                    id="role"
                    type="role"
                    options={roles && roles}
                    components={makeAnimated()}
                    getOptionLabel={(option) => option.name}
                    getOptionValue={(option) => option.id}
                    classNamePrefix="select"
                    styles={customStyle(theme)}
                    onChange={(value) => setFormData({ ...formData, role: value })}
                    maxMenuHeight="200px"
                    placeholder={("Select Role") + ".."}
                    required
                    value={formData.role}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="input-group">
                  <span className="input-group-text   text-light">
                    <Lock size={20} />
                  </span>
                  <input
                    id="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="form-control text-light "
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <div className="input-group">
                  <span className="input-group-text   text-light">
                    <Lock size={20} />
                  </span>
                  <input
                    id="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="form-control text-light"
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
                    <UserPlus className="me-2" size={20} aria-hidden="true" />
                    Sign up
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-muted">
              Already have an account?{" "}
              <Link to="/login" className="text-success text-decoration-none">
                Login here <ArrowRight size={16} />
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
