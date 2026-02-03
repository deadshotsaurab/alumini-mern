import React, { useState, useEffect } from 'react';
import { FaPlus } from "react-icons/fa";
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const AdminForum = () => {
  const [forum, setForum] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchForums();
  }, []);

  const fetchForums = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/forums`);
      console.log(res.data);
      setForum(res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch forums');
    } finally {
      setLoading(false);
    }
  };

  const delForum = async (id) => {
    if (!window.confirm('Are you sure you want to delete this forum?')) {
      return;
    }
    
    try {
      const res = await axios.delete(`${baseUrl}/forums/${id}`);
      toast.info(res.data.message);
      setForum(forum.filter((e) => e.id !== id));
    } catch (err) {
      console.log(err);
      toast.error('Failed to delete forum');
    }
  };

  const handleView = (forumItem) => {
    navigate("/forum/view", { state: { action: "view", data: forumItem } });
  };

  const CutDesc = (content, maxLength) => {
    if (!content) return 'No description';
    
    const strippedContent = content.replace(/<[^>]+>/g, '');
    if (strippedContent.length > maxLength) {
      return strippedContent.substring(0, maxLength) + '...';
    }
    return strippedContent;
  };

  return (
    <>
      <ToastContainer position="top-center" />
      <div className="container-fluid">
        <div className="col-lg-12">
          <div className="row mb-4 mt-4">
            <div className="col-md-12">
              {/* Optional header content */}
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <b>Forum List ({forum.length})</b>
                  <button 
                    onClick={() => navigate("/dashboard/forum/manage")} 
                    className="btn btn-primary btn-sm"
                    type="button"
                  >
                    <FaPlus className="me-1" /> New Forum
                  </button>
                </div>
                <div className="card-body">
                  {loading ? (
                    <div className="text-center py-4">Loading forums...</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-bordered table-condensed table-hover">
                        <colgroup>
                          <col width="5%" />
                          <col width="20%" />
                          <col width="30%" />
                          <col width="20%" />
                          <col width="10%" />
                          <col width="15%" />
                        </colgroup>
                        <thead>
                          <tr>
                            <th className="text-center">#</th>
                            <th className="">Topic</th>
                            <th className="">Description</th>
                            <th className="">Created By</th>
                            <th className="text-center">Comments</th>
                            <th className="text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {forum.length > 0 ? (
                            forum.map((forumItem, index) => (
                              <tr key={forumItem.id || index}>
                                <td className="text-center">{index + 1}</td>
                                <td>
                                  <p className="mb-0"><b>{forumItem.title || 'Untitled'}</b></p>
                                </td>
                                <td>
                                  <p className="mb-0 truncate">
                                    {CutDesc(forumItem.description, 50)}
                                  </p>
                                </td>
                                <td className="text-center">
                                  <p className="mb-0"><b>{forumItem.created_by || 'Unknown'}</b></p>
                                </td>
                                <td className="text-center">
                                  <span className="badge bg-primary">
                                    {forumItem.comments_count || 0}
                                  </span>
                                </td>
                                <td className="text-center">
                                  <div className="d-flex justify-content-center gap-1">
                                    <button 
                                      onClick={() => handleView(forumItem)} 
                                      className="btn btn-sm btn-outline-primary"
                                    >
                                      View
                                    </button>
                                    <Link 
                                      to="/dashboard/forum/manage" 
                                      state={{ status: "edit", data: forumItem }} 
                                      className="btn btn-sm btn-outline-success"
                                    >
                                      Edit
                                    </Link>
                                    <button 
                                      onClick={() => delForum(forumItem.id)} 
                                      className="btn btn-sm btn-outline-danger"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={6} className="text-center py-4">
                                No Forums Available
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
      </div>
    </>
  );
};

export default AdminForum;