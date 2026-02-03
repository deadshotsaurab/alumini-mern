import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const MyAccount = () => {
  const [acc, setAcc] = useState({
    name: '',
    connected_to: '',
    course_id: '',
    email: '',
    gender: '',
    batch: '',
  });
  const [file, setFile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const alumnus_id = localStorage.getItem("alumnus_id");
    const fetchData = async () => {
      try {
        const [alumnusRes, coursesRes] = await Promise.all([
          axios.get(`${baseUrl}/alumni/${alumnus_id}`),
          axios.get(`${baseUrl}/courses`)
        ]);
        setAcc(alumnusRes.data);
        setCourses(coursesRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error("Failed to load account details.");
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setAcc({ ...acc, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const alumnus_id = localStorage.getItem("alumnus_id");
      const user_id = localStorage.getItem("user_id");
      const password = document.getElementById("pswrd").value;

      const formData = new FormData();
      if (file) formData.append('avatar', file);
      formData.append('name', acc.name);
      formData.append('connected_to', acc.connected_to);
      formData.append('course_id', acc.course_id);
      formData.append('email', acc.email);
      formData.append('gender', acc.gender);
      formData.append('batch', acc.batch);
      if (password) formData.append('password', password); // only include if entered
      formData.append('alumnus_id', alumnus_id);
      formData.append('user_id', user_id);

      const response = await axios.put(`${baseUrl}/alumni/account`, formData);
      toast.success(response.data.message);

      // Keep updated values instead of resetting form
      if (file) setFile(null);
      if (password) document.getElementById("pswrd").value = '';
    } catch (error) {
      console.error('Error updating account:', error);
      toast.error(error.response?.data?.message || 'Failed to update account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-center" />
      <header className="masthead">
        <div className="container-fluid h-100">
          <div className="row h-100 align-items-center justify-content-center text-center">
            <div className="col-lg-8 align-self-end mb-4 page-title">
              <h3 className="text-white">Manage Account</h3>
              <FaStar className='text-white' />
              <hr className="divider my-4" />
            </div>
          </div>
        </div>
      </header>

      <section className="page-section bg-dark text-white mb-0" id="about">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <form onSubmit={handleSubmit} className="form-horizontal">
                {/* Name */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Name</label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={acc.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </div>

                {/* Gender & Batch */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Gender</label>
                  <div className="col-sm-4">
                    <select
                      className="form-control"
                      name="gender"
                      value={acc.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <label className="col-sm-2 col-form-label">Batch</label>
                  <div className="col-sm-4">
                    <input
                      type="text"
                      className="form-control"
                      name="batch"
                      value={acc.batch}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Course */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Course Graduated</label>
                  <div className="col-sm-10">
                    <select
                      className="form-control"
                      name="course_id"
                      value={acc.course_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select course</option>
                      {courses.map(c => (
                        <option key={c.id} value={c.id}>{c.course}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Connected To */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Currently Connected To</label>
                  <div className="col-sm-10">
                    <textarea
                      className="form-control"
                      name="connected_to"
                      rows="3"
                      value={acc.connected_to}
                      onChange={handleChange}
                      placeholder="Enter your current connection"
                    ></textarea>
                  </div>
                </div>

                {/* Avatar */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Image</label>
                  <div className="col-sm-10">
                    <input
                      type="file"
                      className="form-control-file"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Email</label>
                  <div className="col-sm-10">
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={acc.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="form-group row mb-3">
                  <label className="col-sm-2 col-form-label">Password</label>
                  <div className="col-sm-10">
                    <input
                      id="pswrd"
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Enter new password (optional)"
                    />
                    <small className="form-text text-info fst-italic">
                      Leave blank if you don’t want to change your password
                    </small>
                  </div>
                </div>

                <div className="form-group row">
                  <div className="col-sm-12 text-center">
                    <button type="submit" className="btn btn-secondary" disabled={loading}>
                      {loading ? "Updating..." : "Update Account"}
                    </button>
                  </div>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MyAccount;
