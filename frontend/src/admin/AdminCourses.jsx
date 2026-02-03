import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState({
    course: '',
    id: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/courses`);
      setCourses(res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) {
      return;
    }
    
    try {
      const response = await axios.delete(`${baseUrl}/courses/${id}`);
      toast.warning(response.data.message);
      setCourses(courses.filter(c => c.id !== id));
    } catch (error) {
      console.error('Error:', error);
      toast.error("Failed to delete course");
    }
  };

  const handleInput = (cname, cid) => {
    setName({
      course: cname,
      id: cid
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.course.trim()) {
      toast.error('Please enter a course name');
      return;
    }

    try {
      if (name.id) {
        // Update existing course
        const res = await axios.put(`${baseUrl}/courses/${name.id}`, { 
          course: name.course 
        });
        toast.success("Course updated successfully");
        
        // Update the course in state
        setCourses(prevCourses => 
          prevCourses.map(course => 
            course.id === name.id 
              ? { ...course, course: name.course } 
              : course
          )
        );
      } else {
        // Create new course
        const res = await axios.post(`${baseUrl}/courses`, { 
          course: name.course 
        });
        toast.success("Course saved successfully");
        
        // Add new course to state - adjust this based on your API response
        const newCourse = res.data; // Assuming API returns the created course object
        setCourses(prevCourses => [...prevCourses, newCourse]);
      }
      
      // Reset form
      setName({ course: '', id: '' });
      
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'An error occurred');
    }
  };

  const resetForm = () => {
    setName({ course: '', id: '' });
  };

  return (
    <div className="container-fluid">
      <ToastContainer position="top-center" />
      <div className="col-lg-12">
        <div className="row">
          <div className="col-md-4">
            <form onSubmit={handleSubmit}>
              <div className="card">
                <div className="card-header">
                  {name.id ? 'Edit Course' : 'Add New Course'}
                </div>
                <div className="card-body">
                  <input type="hidden" name="id" value={name.id} />
                  <div className="form-group">
                    <label className="control-label">Course Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="course"
                      value={name.course}
                      onChange={(e) => setName({ ...name, course: e.target.value })}
                      placeholder="Enter course name"
                      required
                    />
                  </div>
                </div>
                <div className="card-footer">
                  <div className="row">
                    <div className="col-md-6">
                      <button
                        type="submit"
                        className="btn btn-sm btn-primary btn-block"
                        disabled={loading}
                      >
                        {loading ? 'Saving...' : (name.id ? 'Update' : 'Save')}
                      </button>
                    </div>
                    <div className="col-md-6">
                      {name.id && (
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary btn-block"
                          onClick={resetForm}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <b>Course List ({courses.length})</b>
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center">Loading courses...</div>
                ) : (
                  <table className="table table-bordered table-hover">
                    <thead>
                      <tr>
                        <th className="text-center">#</th>
                        <th className="text-center">Course</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.length > 0 ? (
                        courses.map((c, index) => (
                          <tr key={c.id || index}>
                            <td className="text-center">{index + 1}</td>
                            <td>{c.course}</td>
                            <td className="text-center">
                              <button
                                className="btn btn-sm btn-primary mr-2"
                                type="button"
                                onClick={() => handleInput(c.course, c.id)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                type="button"
                                onClick={() => handleDelete(c.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="3" className="text-center">
                            No courses available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCourses;