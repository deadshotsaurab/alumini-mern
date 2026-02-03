import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaComments, FaPlus, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import ManageForum from '../admin/save/ManageForum';
import { baseUrl } from '../utils/globalurl';

const Forum = () => {
    const { isLoggedIn } = useAuth();
    const [forum, setForum] = useState([]);
    const [filteredForum, setFilteredForum] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const [handleAdd, setHandleAdd] = useState(false);

    useEffect(() => {
        axios.get(`${baseUrl}/forums`)
            .then((res) => setForum(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handleView = (topic) => {
        navigate("/forum/view", { state: { action: "view", data: topic } });
    }

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [handleAdd]);

    useEffect(() => {
        const filteredTopics = forum.filter(topic =>
            topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            topic.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredForum(filteredTopics);
    }, [searchQuery, forum]);

    return (
        <>
            {/* Header */}
            <header className="masthead">
                <div className="container-fluid h-100">
                    <div className="row h-100 align-items-center justify-content-center text-center">
                        <div className="col-lg-8 align-self-end mb-4 page-title">
                            <h3 className="text-white">PU Connect Forum</h3>
                            <hr className="divider my-4" />
                            <p className="text-white-75">
                                Connect, share, and discuss! Explore topics, ask questions, and engage with our community.
                            </p>
                            <div className="row col-md-12 mb-2 justify-content-center">
                                {isLoggedIn ? (
                                    !handleAdd && (
                                        <button
                                            onClick={() => setHandleAdd(true)}
                                            className="btn btn-primary btn-block col-sm-4"
                                        >
                                            <FaPlus /> Create New Topic
                                        </button>
                                    )
                                ) : (
                                    <p className='text-white'>Please <strong>login</strong> to create a new topic.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Forum Creation Form */}
            {handleAdd && (
                <div className="container mt-5 pt-2">
                    <div className="col-lg-12">
                        <div className="card mb-4 shadow-lg">
                            <div className="card-body">
                                <h4 className="text-center mb-4">Start a New Discussion</h4>
                                <ManageForum setHandleAdd={setHandleAdd} />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Forum Listing */}
            {!handleAdd && (
                <div className="container mt-3 pt-2">
                    <div className="card mb-4 shadow-sm">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-8">
                                    <div className="input-group mb-3">
                                        <span className="input-group-text" id="filter-field"><FaSearch /></span>
                                        <input
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            type="text"
                                            className="form-control"
                                            placeholder="Search topics..."
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <button className="btn btn-primary btn-block btn-sm">Search</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {filteredForum.length > 0 ? (
                        filteredForum.map((topic, index) => (
                            <div className="card forum-list mb-3 shadow-sm rounded-lg" key={index}>
                                <div className="card-body">
                                    <h4 className="filter-txt">{topic.title}</h4>
                                    <hr />
                                    <p className="truncate filter-txt" dangerouslySetInnerHTML={{ __html: topic.description }}></p>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <div>
                                            <span className="badge badge-info me-2">
                                                Created by: {topic.user.name}
                                            </span>
                                            <span className="badge badge-secondary">
                                                <FaComments /> {topic.comments_count || 0}
                                            </span>
                                        </div>
                                        <button className="btn btn-primary btn-sm" onClick={() => handleView(topic)}>View Topic</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="d-flex flex-column justify-content-center align-items-center p-5">
                            {searchQuery && <p className="text-muted">No topics found for "{searchQuery}".</p>}
                            <h5 className="text-info">No topics available yet. Be the first to create one!</h5>
                        </div>
                    )}
                </div>
            )}
        </>
    );
}

export default Forum;
