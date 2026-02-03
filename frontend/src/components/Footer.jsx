import React from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import { GoVerified } from "react-icons/go";

const Footer = () => {
  const { theme } = useTheme();

  const footerClasses = `py-5 bg-${theme} text-${theme === 'dark' ? 'white' : 'black'}`;
  const iconClasses = `fa-3x mb-3 text-${theme === 'dark' ? 'gray-500' : 'muted'}`;
  const devfooter = "</> by ";

  return (
    <footer className={footerClasses}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h2 className={`mt-0 text-${theme === 'dark' ? 'white' : 'muted'}`}>Contact Us</h2>
            <hr className="divider my-4" />
            <p className={`mb-4 text-${theme === 'dark' ? 'gray-300' : 'muted'}`}>
              We’re here to help! Reach out to us anytime via phone or email.
            </p>
          </div>
        </div>
        <div className="row text-center">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <FaPhone className={iconClasses} />
            <div className={`text-${theme === 'dark' ? 'white' : 'black'}`}>(+91) 8317014533</div>
          </div>
          <div className="col-lg-4 mb-4 mb-lg-0">
            <FaEnvelope className={iconClasses} />
            <a className={`d-block text-${theme === 'dark' ? 'white' : 'primary'}`} href="mailto:24mca00py0046@pondiuni.ac.in">
              24mca00py0046@pondiuni.ac.in
            </a>
          </div>
        </div>
      </div>
      <br />
      <div className="container">
        <div className={`small text-center text-${theme === 'dark' ? 'gray-400' : 'muted'}`}>
          Copyright © 2024 - CS PU | {devfooter}{" "}
          <a
            href="https://saurabhtiwari.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="text-primary"
          >
            Saurabh Tiwari <GoVerified style={{ fontSize: "14px", marginLeft: "4px", color: "#03b3ff" }} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
