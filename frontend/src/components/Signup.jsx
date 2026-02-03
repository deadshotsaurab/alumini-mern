import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { authUrl, baseUrl } from '../utils/globalurl';
import 'react-toastify/dist/ReactToastify.css';

const Signup = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    userType: '',
    course_id: '',
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // Fetch available courses (for Alumni)
    axios.get(`${baseUrl}/courses`)
      .then((res) => setCourses(res.data))
      .catch((err) => console.error('Course fetch error:', err));
  }, []);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { name, email, password, userType } = values;

    if (!name.trim() || !email.trim() || !password.trim() || !userType) {
      toast.warning('Please fill all required fields');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.warning('Please enter a valid email');
      return false;
    }
    if (password.length < 6) {
      toast.warning('Password must be at least 6 characters');
      return false;
    }
    if (userType === 'alumni' && !values.course_id) {
      toast.warning('Please select a course');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // ✅ CHANGED: Use the new endpoint and data structure
      const res = await axios.post(`http://localhost:5000/api/users/register`, {
        name: values.name,
        email: values.email,
        password: values.password,
        type: values.userType === 'alumni' ? 'Alumnus' : 
              values.userType === 'student' ? 'Student' : 
              values.userType === 'faculty' ? 'Faculty' : 'Alumnus'
      });
      
      setLoading(false);

      // ✅ CHANGED: Updated response handling
      if (res.data.success) {
        toast.success(res.data.message);
        setValues({ name: '', email: '', password: '', userType: '', course_id: '' });
        setTimeout(() => navigate('/login', { state: { action: 'navtologin' } }), 2000);
      } else {
        toast.error(res.data.message || 'Registration failed');
      }
    } catch (error) {
      setLoading(false);
      // ✅ CHANGED: Better error handling
      if (error.response && error.response.data) {
        toast.error(error.response.data.message || 'Registration failed');
      } else {
        toast.error('Network error. Please try again.');
      }
      console.error('Registration error:', error);
    }
  };

  return (
    <>
      <ToastContainer position="top-center" hideProgressBar />

      <header className="masthead">
        <div className="container-fluid h-100">
          <div className="row h-100 align-items-center justify-content-center text-center">
            <div className="col-lg-8 align-self-end mb-4 page-title">
              <h3 className="text-white">Create Account</h3>
              <hr className="divider my-4" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mt-3 pt-2">
        <div className="col-lg-12">
          <div className="card mb-4">
            <div className="card-body">
              <div className="row justify-content-center">
                <div className="container col-lg-6 col-md-8 col-sm-10">
                  <form onSubmit={handleSubmit} id="create_account">

                    <div className="form-group">
                      <label htmlFor="name">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        required
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        required
                        value={values.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        required
                        value={values.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                      />
                      <small className="form-text text-muted fst-italic">
                        Password must be at least 6 characters
                      </small>
                    </div>

                    <div className="form-group">
                      <label htmlFor="userType">User Type</label>
                      <select
                        className="custom-select"
                        id="userType"
                        name="userType"
                        value={values.userType}
                        onChange={handleChange}
                        required
                      >
                        <option value="" disabled>Please select</option>
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="alumni">Alumni</option>
                      </select>
                    </div>

                    {values.userType === 'alumni' && (
                      <div className="form-group">
                        <label htmlFor="course_id">Course</label>
                        <select
                          className="form-control select2"
                          name="course_id"
                          value={values.course_id}
                          onChange={handleChange}
                          required
                        >
                          <option value="" disabled>Select course</option>
                          {courses.map((c) => (
                            <option key={c.id} value={c.id}>{c.course}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    <hr className="divider" />
                    <div className="row justify-content-center">
                      <div className="col-md-6 text-center">
                        <button type="submit" className="btn btn-info btn-block" disabled={loading}>
                          {loading ? 'Creating...' : 'Create Account'}
                        </button>
                      </div>
                    </div>

                  </form>
                  <p className="text-center mt-3">
                    Already have an account?{' '}
                    <a href="/login">Login here</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;