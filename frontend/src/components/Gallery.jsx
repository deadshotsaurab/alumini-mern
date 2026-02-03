import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { baseUrl } from '../utils/globalurl';

const Gallery = () => {
    const [gallery, setGallery] = useState([]);

    useEffect(() => {
        axios.get(`${baseUrl}/gallery`)
            .then((res) => setGallery(res.data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <>
            {/* Header Section */}
            <header className="masthead">
                <div className="container-fluid h-100">
                    <div className="row h-100 align-items-center justify-content-center text-center">
                        <div className="col-lg-8 align-self-end mb-4 page-title">
                            <h3 className="text-white">Gallery</h3>
                            <hr className="divider my-4" />
                            <p className="text-white-75">
                                Explore moments from PU Connect events, student activities, and alumni gatherings. 
                                Memories captured to inspire, connect, and celebrate our vibrant community.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Gallery Grid */}
            <div className="container-fluid mt-4 pt-2">
                <div className="row g-4">
                    {gallery.length > 0 ? (
                        gallery.map((item, index) => (
                            <div className="col-md-6 col-lg-4" key={index}>
                                <div className="card shadow-sm gallery-list hover-effect rounded-lg">
                                    <img 
                                        src={`${baseUrl}/${item.image_path}`} 
                                        className="card-img-top img-fluid galleryimg rounded-top" 
                                        alt={item.about || "Gallery Image"} 
                                    />
                                    <div className="card-body text-center">
                                        <p className="text-muted mb-0 truncate" style={{ fontSize: "0.9rem" }}>
                                            {item.about || "No description available"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="d-flex flex-column justify-content-center align-items-center p-5">
                            <h5 className="text-muted">No images to display yet. Check back soon!</h5>
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
                .hover-effect:hover {
                    transform: translateY(-5px);
                    transition: all 0.3s ease-in-out;
                }
                .galleryimg {
                    max-height: 300px;
                    object-fit: cover;
                }
                .truncate {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
            `}</style>
        </>
    );
};

export default Gallery;
