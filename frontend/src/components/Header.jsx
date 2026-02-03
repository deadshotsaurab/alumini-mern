import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaAngleDown, FaCog, FaPowerOff } from 'react-icons/fa';
import { MdDashboard } from "react-icons/md";
import logo from "../assets/uploads/logo.png";
import { useAuth } from '../AuthContext';
import { useTheme } from '../ThemeContext';
import axios from 'axios';
import { Fade as Hamburger } from 'hamburger-react';
import { authUrl } from '../utils/globalurl';

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const { logout, isLoggedIn, isAdmin } = useAuth();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [name, setName] = useState("User");
    const navRef = useRef(null);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const isActive = (path) => location.pathname === path ? 'headnavactive' : '';

    useEffect(() => {
        const user_name = localStorage.getItem("user_name");
        if (user_name) setName(user_name);
    }, [location]);

    // Close menu if clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        axios.post(`${authUrl}/logout`)
            .then(() => {
                navigate("/", { state: { action: "homelogout" } });
                localStorage.clear();
                logout();
            })
            .catch(err => console.error(err));
    };

    return (
        <nav className={`navbar navbar-expand-lg navbar-${theme} fixed-top`} id="mainNav">
            <div className="container">
                <Link className="navbar-brand" to="/"><img src={logo} className='logoimg' alt="PU Connect Logo"/></Link>
                <button className="navbar-toggler" type="button">
                    <Hamburger hideOutline={false} rounded color="#FFFFFF" toggled={isMenuOpen} toggle={setIsMenuOpen} />
                </button>
                <div ref={navRef} className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarResponsive">
                    <ul className="navbar-nav ms-auto my-2 my-lg-0">
                        {['/', '/alumni', '/gallery', '/jobs', '/forums', '/about'].map((path, i) => {
                            const label = path === '/' ? 'Home' : path.slice(1).charAt(0).toUpperCase() + path.slice(2);
                            return (
                                <li className="nav-item" key={i}>
                                    <Link onClick={toggleMenu} className={`nav-link ${isActive(path)}`} to={path}>{label}</Link>
                                </li>
                            );
                        })}

                        {!isLoggedIn && (
                            <li className="nav-item">
                                <Link onClick={toggleMenu} className={`nav-link ${isActive("/login")}`} to="/login">Login</Link>
                            </li>
                        )}

                        {isLoggedIn && (
                            <li className="nav-item dropdown">
                                <Link className="nav-link" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    {name} <FaAngleDown />
                                </Link>
                                <ul className="dropdown-menu">
                                    {isAdmin ? (
                                        <li><Link onClick={toggleMenu} className="dropdown-item" to="dashboard"><MdDashboard /> Dashboard</Link></li>
                                    ) : (
                                        <li><Link onClick={toggleMenu} className="dropdown-item" to="account"><FaCog /> Manage Account</Link></li>
                                    )}
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item" onClick={handleLogout}><FaPowerOff /> Logout</button></li>
                                </ul>
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            <style jsx>{`
                .headnavactive {
                    border-bottom: 2px solid #03b3ff;
                }
                .navbar-nav .nav-link:hover {
                    color: #03b3ff;
                    transition: color 0.3s ease-in-out;
                }
            `}</style>
        </nav>
    );
};

export default Header;
