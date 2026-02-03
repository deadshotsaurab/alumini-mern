import React, { useState, useEffect } from 'react';
import { FaPlus } from 'react-icons/fa';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { baseUrl } from '../utils/globalurl';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/events`);
      setEvents(res.data);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  const delEvent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }
    
    try {
      const res = await axios.delete(`${baseUrl}/events/${id}`);
      toast.success(res.data.message);
      setEvents(events.filter((e) => e.id !== id));
    } catch (err) {
      console.log(err);
      toast.error('Failed to delete event');
    }
  };

  // Function to format the timestamp
  const formatDate = (timestamp) => {
    if (!timestamp) return 'No date set';
    
    try {
      const options = { month: 'long', day: 'numeric', year: 'numeric' };
      return new Date(timestamp).toLocaleDateString('en-US', options);
    } catch (error) {
      return 'Invalid date';
    }
  };

  // Function to truncate the content and remove HTML tags
  const CutContent = (content, maxLength) => {
    if (!content) return 'No description';
    
    const strippedContent = content.replace(/<[^>]+>/g, ''); // Remove HTML tags
    if (strippedContent.length > maxLength) {
      return strippedContent.substring(0, maxLength) + '...';
    }
    return strippedContent;
  };

  const handleView = (event) => {
    navigate("/events/view", { state: { action: "view", data: event } });
  };

  return (
    <div className="container-fluid">
      <ToastContainer position="top-center" />
      <div className="col-lg-12">
        <div className="row mb-4 mt-4">
          <div className="col-md-12">
            {/* Optional: Add breadcrumb or page title here */}
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <b>List of Events ({events.length})</b>
                <Link 
                  to="/dashboard/events/manage" 
                  className="btn btn-primary btn-sm"
                  id="new_event"
                >
                  <FaPlus className="me-1" /> New Event
                </Link>
              </div>
              <div className="card-body">
                {loading ? (
                  <div className="text-center py-4">Loading events...</div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-condensed table-bordered table-hover">
                      <thead>
                        <tr>
                          <th className="text-center">#</th>
                          <th className="">Schedule</th>
                          <th className="">Title</th>
                          <th className="">Description</th>
                          <th className="">Participants</th>
                          <th className="text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {events.length > 0 ? (
                          events.map((event, index) => (
                            <tr key={event.id || index}>
                              <td className="text-center">{index + 1}</td>
                              <td>{formatDate(event.schedule)}</td>
                              <td>
                                <strong>{event.title || 'Untitled Event'}</strong>
                              </td>
                              <td>{CutContent(event.content, 50)}</td>
                              <td className="text-center">
                                <span className="badge bg-primary">
                                  {event.commits_count || 0}
                                </span>
                              </td>
                              <td className="text-center">
                                <div className="d-flex justify-content-center gap-1">
                                  <button 
                                    onClick={() => handleView(event)} 
                                    className="btn btn-sm btn-outline-primary"
                                  >
                                    View
                                  </button>
                                  <Link 
                                    to="/dashboard/events/manage" 
                                    state={{ status: "edit", data: event }} 
                                    className="btn btn-sm btn-outline-success"
                                  >
                                    Edit
                                  </Link>
                                  <button 
                                    onClick={() => delEvent(event.id)} 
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
                              No Events Available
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
  );
};

export default AdminEvents;