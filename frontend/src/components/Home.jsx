import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import {
  FiBook,
  FiUsers,
  FiClipboard,
  FiTool,
  FiArrowRightCircle,
} from "react-icons/fi";
import { FaCalendar } from "react-icons/fa";
import { useAuth } from "../AuthContext";
import { useTheme } from "../ThemeContext";
import imgcs from "../assets/uploads/imgcs.jpg";
import { baseUrl } from "../utils/globalurl";

const Home = () => {
  const { theme } = useTheme();
  const { isLoggedIn, isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      const user_name = localStorage.getItem("user_name");
      if (location.state?.action === "homelogin") {
        toast.success(`Welcome back, ${user_name}!`);
      }
    }
    if (location.state?.action === "homelogout") {
      toast.info("You have successfully logged out.");
    }
  }, [location.state, isLoggedIn]);

  useEffect(() => {
    axios
      .get(`${baseUrl}/events/upcoming-events`)
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));
  }, []);

  const formatDate = (timestamp) =>
    new Date(timestamp).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
    });

  return (
    <div className={`bg-${theme}`}>
      <ToastContainer
        hideProgressBar
        position="top-center"
        pauseOnHover={false}
        pauseOnFocusLoss={false}
      />

      {/* Hero Section */}
      <header
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${imgcs})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          height: "100vh",
        }}
      >
        <div className="container">
          <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown">
            Welcome to PU Connect Alumni
          </h1>
          <p className="lead mb-4 animate__animated animate__fadeInUp">
            A vibrant network connecting Pondicherry University alumni worldwide
          </p>
          <div className="animate__animated animate__fadeInUp animate__delay-1s">
            {!isAdmin && (
              <Link className="btn btn-primary btn-lg me-2" to="about">
                Explore More
              </Link>
            )}
            {!isLoggedIn && (
              <Link className="btn btn-light btn-lg me-2" to="login">
                Login
              </Link>
            )}
            {isLoggedIn && isAdmin && (
              <Link className="btn btn-warning btn-lg me-2" to="dashboard">
                Admin Dashboard
              </Link>
            )}
            {isLoggedIn && !isAdmin && (
              <Link className="btn btn-success btn-lg" to="account">
                Profile
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Alumni Benefits */}
      <section className="py-5 bg-light" id="benefits">
        <div className="container text-center">
          <h2 className="fw-bold text-uppercase mb-3">Alumni Benefits</h2>
          <p className="text-muted mb-5">
            Unlock exclusive resources, events, and opportunities to help you
            grow and stay connected.
          </p>
          <div className="row g-4">
            {[
              {
                icon: <FiClipboard size={45} />,
                title: "Career Support",
                desc: "Guidance, mentorship, and opportunities to boost your career.",
              },
              {
                icon: <FiBook size={45} />,
                title: "Library Access",
                desc: "Continue learning with our digital & physical library.",
              },
              {
                icon: <FiTool size={45} />,
                title: "Sports & Facilities",
                desc: "Access to university sports & recreation centers.",
              },
              {
                icon: <FiUsers size={45} />,
                title: "Alumni Directory",
                desc: "Connect with peers across industries and locations.",
              },
            ].map((b, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className="card h-100 border-0 shadow hover-shadow transition">
                  <div className="card-body text-center">
                    <div className="text-primary mb-3">{b.icon}</div>
                    <h5 className="fw-bold">{b.title}</h5>
                    <p className="text-muted">{b.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-5" id="events">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Upcoming Events</h2>
          {events?.length > 0 ? (
            <div className="row g-4">
              {events.map((e, i) => (
                <div className="col-md-6" key={i}>
                  <div className="card event-card shadow border-0 h-100 hover-shadow transition">
                    <div className="card-body">
                      <h5 className="fw-bold">{e.title}</h5>
                      <p className="text-muted small mb-2">
                        <FaCalendar className="me-2" />
                        {formatDate(e.schedule)}
                      </p>
                      <p
                        className="truncate"
                        dangerouslySetInnerHTML={{ __html: e.content }}
                      ></p>
                      <button
                        className="btn btn-outline-primary btn-sm mt-2"
                        onClick={() =>
                          navigate("events/view", {
                            state: { action: "view", data: e },
                          })
                        }
                      >
                        Read More <FiArrowRightCircle />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="card shadow-sm border-0 p-4 d-inline-block">
                <h5 className="mb-0 text-muted">
                  Stay tuned! More events coming soon.
                </h5>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-5 bg-light" id="quick-links">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Quick Links</h2>
          <div className="row justify-content-center g-3">
            <div className="col-md-3">
              <Link className="btn btn-outline-dark w-100 py-3 hover-shadow transition" to="/news">
                News & Updates
              </Link>
            </div>
            <div className="col-md-3">
              <Link className="btn btn-outline-dark w-100 py-3 hover-shadow transition" to="/gallery">
                Photo Gallery
              </Link>
            </div>
            <div className="col-md-3">
              <Link className="btn btn-outline-dark w-100 py-3 hover-shadow transition" to="/forums">
                Alumni Forums
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hover-shadow:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
          transition: all 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Home;
