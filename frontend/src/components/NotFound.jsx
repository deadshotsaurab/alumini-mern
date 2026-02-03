import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center bg-light">
      <h1 className="display-1 mb-3" role="img" aria-label="sad emoji">😢</h1>
      <h2 className="mb-3">Page Not Found</h2>
      <p className="lead mb-4">Sorry, the page you are looking for does not exist.</p>
      <div className="d-flex gap-3">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-primary"
        >
          Go Back
        </button>
        <button
          onClick={() => navigate('/')}
          className="btn btn-secondary"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
