import axios from 'axios';
import React, { useEffect, useState } from 'react';
import logo from "../assets/uploads/logo.png"
import { baseUrl } from '../utils/globalurl';

const About = () => {
  const [system, setSystem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/settings`);
      console.log('Settings data:', res.data);
      setSystem(res.data);
    } catch (err) {
      console.log('Error fetching settings:', err);
      // If settings endpoint fails, we'll just show the static content
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="masthead">
        <div className="container">
          <div className="row mt-5 h-100 align-items-center justify-content-center text-center">
            <div
              className="col-lg-10 align-self-end mb-4"
              style={{
                background: "rgba(0,0,0,0.5)",
                borderRadius: "15px",
                padding: "30px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
              }}
            >
              <img src={logo} alt="PU Logo" className="aboutlogo mb-3" style={{ width: "80px" }} />
              <h2 className="text-uppercase text-white font-weight-bold">About Us</h2>
              <hr className="divider my-4" />
              <p className="text-white-75 text-light mb-3">
                <strong>Pondicherry University</strong>, a Central University established in 1985, 
                is committed to excellence in teaching, research, and community engagement. 
                With its lush green campus by the Bay of Bengal, PU fosters innovation and 
                inclusivity in higher education.
              </p>
              <p className="text-white-75 text-light">
                <em>“Connecting the past, empowering the future.”</em>
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="page-section bg-light">
        <div className="container text-center">
          <h2 className="mb-4 font-weight-bold text-dark">PU Connect Alumni Network</h2>
          <p className="text-muted" style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
            PU Connect is more than just an alumni network—it's a family. 
            Here, students, alumni, and faculty come together to share experiences, 
            celebrate achievements, and build bridges for future opportunities. 
            From mentorship and career guidance to reunions and collaborative projects, 
            PU Connect keeps the PU spirit alive long after graduation.
          </p>
          <p className="text-muted" style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
            Our mission is simple: <strong>to create a lifelong bond</strong> that empowers every 
            Pondicherry University student and graduate to thrive—wherever life takes them.
          </p>
        </div>
      </section>

      {/* Dynamic content from settings */}
      {system && (
        <section className="page-section">
          <div className="container">
            <h2 className='text-center mb-3'>{system.name}</h2>
            <p
              className="text-center text-muted"
              dangerouslySetInnerHTML={{ __html: system.about_content }}
            ></p>
          </div>
        </section>
      )}

      {/* Fallback if settings API fails */}
      {!loading && !system && (
        <section className="page-section">
          <div className="container text-center">
            <h2 className='text-center mb-3'>Our University</h2>
            <p className="text-center text-muted">
              Pondicherry University continues to be a beacon of knowledge and innovation, 
              nurturing future leaders and contributing to societal development through 
              quality education and research excellence.
            </p>
          </div>
        </section>
      )}
    </>
  );
};

export default About;