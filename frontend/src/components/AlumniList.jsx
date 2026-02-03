import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaSearch, FaUserGraduate } from 'react-icons/fa';
import defaultavatar from "../assets/uploads/defaultavatar.jpg"
import { baseUrl } from '../utils/globalurl';

const AlumniList = () => {
    const [alumniList, setAlumniList] = useState([]);
    const [filteredAlumni, setFilteredAlumni] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        axios.get(`${baseUrl}/alumni`)
            .then((res) => {
                setAlumniList(res.data);
                setFilteredAlumni(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    const handleSearchInputChange = (e) => {
        setSearchQuery(e.target.value);
    }

    useEffect(() => {
        if (alumniList.length > 0) {
            const filteredlist = alumniList.filter(list =>
                list.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                list.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
                list.batch.toString().includes(searchQuery)
            );
            setFilteredAlumni(filteredlist);
        }
    }, [searchQuery, alumniList]);

    return (
        <>
            {/* Hero Header */}
            <header className="masthead">
                <div className="container-fluid h-100">
                    <div className="row h-100 align-items-center justify-content-center text-center">
                        <div className="col-lg-9 align-self-end mb-4 page-title"
                            style={{
                                background: "rgba(0,0,0,0.6)",
                                padding: "30px",
                                borderRadius: "15px"
                            }}>
                            <h2 className="text-white font-weight-bold">
                                <FaUserGraduate /> PU Alumni Network
                            </h2>
                            <hr className="divider my-4" />
                            <p className="text-white-75 text-light">
                                <em>"A community that grows stronger with every graduate."</em>
                            </p>
                            <p className="text-white">
                                Welcome to the proud alumni family of <strong>Pondicherry University</strong>.  
                                Here, memories meet opportunities — reconnect with friends, celebrate achievements, 
                                and inspire the next generation of leaders.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Search Section */}
            {alumniList.length > 0 && (
                <div className="container mt-4">
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-9">
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="filter-field">
                                                <FaSearch />
                                            </span>
                                        </div>
                                        <input
                                            value={searchQuery}
                                            onChange={handleSearchInputChange}
                                            type="text"
                                            className="form-control"
                                            id="filter"
                                            placeholder="Search alumni by name, course, or batch..."
                                            aria-label="Filter"
                                            aria-describedby="filter-field"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <button className="btn btn-primary btn-block">
                                        Search
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Alumni Grid */}
            <div className="container-fluid mt-3 pt-2">
                {filteredAlumni.length > 0 ? (
                    <div className="row">
                        {filteredAlumni.map((a, index) => (
                            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                                <div className="card h-100 shadow-lg border-0 alumni-card">
                                    <div className="text-center mt-3">
                                        <img
                                            src={a.avatar ? `${baseUrl}/${a.avatar}` : defaultavatar}
                                            className="rounded-circle img-fluid"
                                            alt="avatar"
                                            style={{ width: "120px", height: "120px", objectFit: "cover" }}
                                        />
                                    </div>
                                    <div className="card-body text-center">
                                        <h5 className="card-title">
                                            {a.name}
                                        </h5>
                                        {a.status === 1 ? (
                                            <span className="badge badge-success mb-2">Verified Alum</span>
                                        ) : (
                                            <span className="badge badge-secondary mb-2">Pending Verification</span>
                                        )}
                                        <p className="card-text text-muted mb-1">
                                            <strong>Email:</strong> {a.email}
                                        </p>
                                        {a.course && (
                                            <p className="card-text text-muted mb-1">
                                                <strong>Course:</strong> {a.course}
                                            </p>
                                        )}
                                        {a.batch !== "0000" && (
                                            <p className="card-text text-muted mb-1">
                                                <strong>Batch:</strong> {a.batch}
                                            </p>
                                        )}
                                        {a.connected_to && (
                                            <p className="card-text text-muted">
                                                <strong>Currently working:</strong> {a.connected_to}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="d-flex flex-column justify-content-center align-items-center p-5">
                        <h5 className="text-muted">No alumni found for "{searchQuery}".</h5>
                        <p className="text-secondary">Try searching with a different name, course, or batch.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default AlumniList;
