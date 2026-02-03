import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/users`);
      setUsers(res.data);
      console.log('Users data:', res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const delUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      setDeletingId(id);
      const res = await axios.delete(`${baseUrl}/users/${id}`);
      toast.info(res.data.message);
      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      console.log(err);
      toast.error('Failed to delete user');
    } finally {
      setDeletingId(null);
    }
  };

  const getUserTypeBadge = (type) => {
    const typeConfig = {
      'admin': { class: 'bg-danger', text: 'Admin' },
      'user': { class: 'bg-primary', text: 'User' },
      'moderator': { class: 'bg-warning', text: 'Moderator' },
      'alumni': { class: 'bg-success', text: 'Alumni' }
    };

    const config = typeConfig[type] || { class: 'bg-secondary', text: type };
    
    return (
      <span className={`badge ${config.class} text-white`}>
        {config.text}
      </span>
    );
  };

  return (
    <div className="container-fluid mt-4">
      <ToastContainer position="top-center" />

      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-lg-12">
          <div className="d-flex justify-content-between align-items-center">
            <h4>User Management</h4>
            <Link 
              to="/dashboard/users/manage" 
              className="btn btn-primary btn-sm"
              id="new_user"
            >
              <FaPlus className="me-1" /> New User
            </Link>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Users List ({users.length})</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2">Loading users...</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-bordered table-hover">
                    <thead className="table-dark">
                      <tr>
                        <th className="text-center">#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th className="text-center">Type</th>
                        <th className="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length > 0 ? (
                        users.map((user, index) => (
                          <tr key={user.id || index}>
                            <td className="text-center">{index + 1}</td>
                            <td>
                              <strong>{user.name || 'N/A'}</strong>
                            </td>
                            <td>{user.email || 'N/A'}</td>
                            <td className="text-center">
                              {getUserTypeBadge(user.type)}
                            </td>
                            <td className="text-center">
                              <div className="btn-group" role="group">
                                <Link 
                                  to="/dashboard/users/manage" 
                                  state={{ status: "edit", data: user }} 
                                  className="btn btn-outline-primary btn-sm"
                                >
                                  <FaEdit className="me-1" /> Edit
                                </Link>
                                <button 
                                  onClick={() => delUser(user.id)} 
                                  className="btn btn-outline-danger btn-sm"
                                  disabled={deletingId === user.id}
                                >
                                  <FaTrash className="me-1" /> 
                                  {deletingId === user.id ? 'Deleting...' : 'Delete'}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-4">
                            <div className="text-muted">
                              <i className="fas fa-users fa-2x mb-3 d-block"></i>
                              No users found
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;