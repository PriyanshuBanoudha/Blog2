import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">
          {/* About */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">
              <span className="text-primary">Blog</span>y
            </h5>
            <p className="text-secondary">
              A modern blog website built with React, Vite, and Bootstrap.
              Stay updated with the latest articles and news.
            </p>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-outline-light btn-sm">Twitter</a>
              <a href="#" className="btn btn-outline-light btn-sm">Facebook</a>
              <a href="#" className="btn btn-outline-light btn-sm">Instagram</a>
              <a href="#" className="btn btn-outline-light btn-sm">LinkedIn</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-secondary text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-secondary text-decoration-none">
                  About
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-secondary text-decoration-none">
                  Contact
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/category/1" className="text-secondary text-decoration-none">
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Categories</h6>
            <ul className="list-unstyled">
              {['Technology', 'Business', 'Lifestyle', 'Travel', 'Food'].map(
                (cat, index) => (
                  <li key={index} className="mb-2">
                    <Link
                      to={`/category/${index + 1}`}
                      className="text-secondary text-decoration-none"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Newsletter</h6>
            <p className="text-secondary small">
              Subscribe to get the latest posts delivered to your inbox.
            </p>
            <form>
              <div className="input-group">
                <input
                  type="email"
                  className="form-control form-control-sm"
                  placeholder="Your email"
                />
                <button className="btn btn-primary btn-sm">Subscribe</button>
              </div>
            </form>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-secondary small mb-0">
              © {currentYear} <span className="text-primary">Blogy</span>. All
              Rights Reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <small className="text-secondary">
              Built with  using React + Bootstrap
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;