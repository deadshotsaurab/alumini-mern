import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaBuilding, FaMapMarker, FaPlus, FaSearch, FaBriefcase } from 'react-icons/fa';
import ViewJobs from '../admin/view/ViewJobs';
import ManageJobs from '../admin/save/ManageJobs';
import { useAuth } from '../AuthContext';
import { baseUrl } from '../utils/globalurl';

const Careers = () => {
    const { isLoggedIn } = useAuth();
    const [filteredJob, setFilteredJob] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [handleAdd, setHandleAdd] = useState(false);
    const [loading, setLoading] = useState(true);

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
            console.log('Jobs data:', res.data);
            setJobs(res.data);
            setFilteredJob(res.data);
        } catch (err) {
            console.error('Error fetching jobs:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [handleAdd]);

    useEffect(() => {
        const filteredCareer = jobs.filter(job =>
            job.job_title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.company?.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredJob(filteredCareer);
    }, [searchQuery, jobs]);

    return (
        <>
            {/* Header Section */}
            <header className="masthead">
                <div className="container-fluid h-100">
                    <div className="row h-100 align-items-center justify-content-center text-center">
                        <div className="col-lg-9 align-self-end mb-4 page-title"
                            style={{ background: "rgba(0,0,0,0.55)", padding: "30px", borderRadius: "15px" }}>
                            <h2 className="text-white font-weight-bold"><FaBriefcase /> Careers at PU Connect</h2>
                            <hr className="divider my-4" />
                            <p className="text-white-75 text-light">
                                <em>"Your career is a journey — and we're here to help you take the next step."</em>
                            </p>
                            <p className="text-white">
                                <strong>PU Connect</strong> is where students, alumni, and recruiters come together 
                                to share opportunities, mentor one another, and create meaningful connections. 
                                Whether you're hunting for your first role, exploring new challenges, or giving back 
                                by sharing openings, your next big opportunity starts here.
                            </p>
                            <div className="row col-md-12 mb-2 justify-content-center">
                                {isLoggedIn ? (
                                    handleAdd ? null : (
                                        <button
                                            onClick={() => setHandleAdd(true)}
                                            className="btn btn-primary btn-block col-sm-5"
                                            type="button"
                                            id="new_career">
                                            <FaPlus /> Post a Job Opportunity
                                        </button>
                                    )
                                ) : (
                                    <p className='text-white'>Please <strong>login</strong> to post job opportunities.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Job Posting Form */}
            {handleAdd && (
                <div className="container mt-5 pt-2">
                    <div className="col-lg-12">
                        <div className="card mb-4 shadow-lg">
                            <div className="card-body">
                                <h4 className="text-center mb-4">Share a Career Opportunity</h4>
                                <div className="row justify-content-center">
                                    <ManageJobs setHandleAdd={setHandleAdd} onJobAdded={fetchJobs} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Job Listings */}
            {!handleAdd && (
                <div className="container mt-4 pt-2">
                    <div className="card mb-4 shadow-sm">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-8">
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="filter-field"><FaSearch /></span>
                                        </div>
                                        <input
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            type="text"
                                            className="form-control"
                                            placeholder="Search by title, company, or location..."
                                            id="filter"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <button className="btn btn-primary btn-block btn-sm">Search</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center py-4">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading jobs...</span>
                            </div>
                            <p className="mt-2">Loading job opportunities...</p>
                        </div>
                    ) : filteredJob.length > 0 ? (
                        filteredJob.map((job, index) => (
                            <div className="card job-list mb-3 shadow-sm rounded-lg" key={job.id || index}>
                                <div className="card-body">
                                    <h4 className="filter-txt">{job.job_title || job.title || 'Untitled Position'}</h4>
                                    <div className="mb-2 text-muted">
                                        <FaBuilding /> {job.company || 'Company not specified'} &nbsp; | &nbsp;
                                        <FaMapMarker /> {job.location || 'Location not specified'}
                                    </div>
                                    <p 
                                        dangerouslySetInnerHTML={{ __html: job.description || 'No description available' }} 
                                        className="truncate filter-txt"
                                    ></p>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <span className="badge badge-info px-3 py-2">
                                            <i>Posted by: {job.user?.name || 'Unknown'}</i>
                                        </span>
                                        <button
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => openModal(job)}>
                                            Read More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="d-flex flex-column justify-content-center align-items-center p-5">
                            <h5 className="text-muted">
                                {jobs.length === 0 ? 'No job opportunities available yet.' : `No jobs found for "${searchQuery}". Try broadening your search.`}
                            </h5>
                        </div>
                    )}
                </div>
            )}

            {/* Modal for Job Details */}
            {isModalOpen && selectedJob && (
                <ViewJobs job={selectedJob} closeModal={closeModal} />
            )}
        </>
    );
};

export default Careers;