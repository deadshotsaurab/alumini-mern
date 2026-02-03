import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import ViewJobs from './view/ViewJobs';
import { baseUrl } from '../utils/globalurl';

const AdminJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const openModal = (job) => {
        setSelectedJob(job);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedJob(null);
        setIsModalOpen(false);
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${baseUrl}/jobs`);
            console.log(res.data);
            setJobs(res.data);
        } catch (err) {
            console.log(err);
            toast.error('Failed to fetch jobs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this job?')) {
            return;
        }

        try {
            setDeletingId(id);
            const response = await axios.delete(`${baseUrl}/jobs/${id}`);
            toast.warning(response.data.message);
            setJobs(jobs.filter(job => job.id !== id));
        } catch (error) {
            console.error('Error:', error);
            toast.error(error.response?.data?.message || 'Failed to delete job');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <>
            <ToastContainer position="top-center" />
            <div className="container-fluid">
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
                                    <b>Jobs List ({jobs.length})</b>
                                    <Link 
                                        to="/dashboard/jobs/manage" 
                                        className="btn btn-primary btn-sm"
                                    >
                                        <FaPlus className="me-1" /> New Job
                                    </Link>
                                </div>
                                <div className="card-body">
                                    {loading ? (
                                        <div className="text-center py-4">Loading jobs...</div>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-bordered table-condensed table-hover">
                                                <thead>
                                                    <tr>
                                                        <th className="text-center">#</th>
                                                        <th className="">Company</th>
                                                        <th className="">Job Title</th>
                                                        <th className="">Posted By</th>
                                                        <th className="text-center">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {jobs.length > 0 ? (
                                                        jobs.map((job, index) => (
                                                            <tr key={job.id || index}>
                                                                <td className="text-center">{index + 1}</td>
                                                                <td>
                                                                    <b>{job.company || 'N/A'}</b>
                                                                </td>
                                                                <td>
                                                                    <b>{job.job_title || 'Untitled'}</b>
                                                                </td>
                                                                <td>
                                                                    <b>{job.user?.name || 'Unknown'}</b>
                                                                </td>
                                                                <td className="text-center">
                                                                    <div className="d-flex justify-content-center gap-1">
                                                                        <button 
                                                                            className="btn btn-sm btn-outline-primary" 
                                                                            type="button" 
                                                                            onClick={() => openModal(job)}
                                                                        >
                                                                            View
                                                                        </button>
                                                                        <Link 
                                                                            to="/dashboard/jobs/manage" 
                                                                            state={{ action: "edit", data: job }} 
                                                                            className="btn btn-sm btn-outline-success"
                                                                        >
                                                                            Edit
                                                                        </Link>
                                                                        <button 
                                                                            className="btn btn-sm btn-outline-danger" 
                                                                            type="button" 
                                                                            onClick={() => handleDelete(job.id)}
                                                                            disabled={deletingId === job.id}
                                                                        >
                                                                            {deletingId === job.id ? 'Deleting...' : 'Delete'}
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={5} className="text-center py-4">
                                                                No Jobs Available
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
            
            {/* View Job Modal */}
            {isModalOpen && selectedJob && (
                <ViewJobs job={selectedJob} closeModal={closeModal} />
            )}
        </>
    );
}

export default AdminJobs;