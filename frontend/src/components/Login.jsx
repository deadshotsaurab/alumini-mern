import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import { useAuth } from '../AuthContext';
import { authUrl } from '../utils/globalurl';

const Login = () => {
  const { login } = useAuth();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.action === 'navtologin') {
      toast.info("Please Login to continue");
    }
  }, [location.state]);

  axios.defaults.withCredentials = true;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors(null);

    try {
      const res = await axios.post(`${authUrl}/login`, values);
      if (res.data.loginStatus) {
        localStorage.setItem("user_id", res.data.userId);
        localStorage.setItem("user_type", res.data.userType);
        localStorage.setItem("user_name", res.data.userName);
        localStorage.setItem("alumnus_id", res.data.alumnus_id);
        login();
        toast.success(`Welcome, ${res.data.userName}`);
        navigate("/", { state: { action: "homelogin" } });
      } else {
        setErrors(res.data.Error);
        toast.error(res.data.Error);
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors) setErrors(null); // reset errors on input change
  };

  return (
    <>
      <ToastContainer position="top-center" />
      <header className="masthead">
        <div className="container-fluid h-100">
          <div className="row h-100 align-items-center justify-content-center text-center">
            <div className="col-lg-8 align-self-end mb-4 page-title">
              <h3 className="text-white">Login Account</h3>
              <hr className="divider my-4" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mt-3 pt-2">
        <div className="col-lg-12">
          <div className="card mb-4 shadow-sm">
            <div className="card-body">
              <div className="row justify-content-center">
                <div className="container-fluid col-lg-6 col-md-8 col-sm-10">
                  <form onSubmit={handleSubmit}>
                    <div className="form-group mb-3">
                      <label htmlFor="email" className="control-label">Email</label>
                      <input
                        onChange={handleChange}
                        type="email"
                        id="email"
                        name="email"
                        value={values.email}
                        required
                        className="form-control"
                        autoFocus
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="form-group mb-3">
                      <label htmlFor="password" className="control-label">Password</label>
                      <input
                        onChange={handleChange}
                        type="password"
                        id="password"
                        name="password"
                        value={values.password}
                        required
                        className="form-control"
                        placeholder="Enter your password"
                      />
                      {errors && <div className='text-danger mt-2'>{errors}</div>}
                      <small className='mt-2 text-muted d-block'>
                        Don't have an account? <Link to="/signup">Sign up here</Link>
                      </small>
                    </div>

                    <hr className="divider" />
                    <div className="row justify-content-center">
                      <div className="col-md-6 text-center">
                        <button type="submit" className="btn btn-info btn-block" disabled={loading}>
                          {loading ? "Logging in..." : "Login"}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
