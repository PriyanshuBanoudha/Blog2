import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">Contact Us</h1>
          <p className="text-secondary">
            Have a question or suggestion? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Info */}
            <div className="col-lg-5">
              <h3 className="fw-bold mb-4">Get in Touch</h3>

              <div className="d-flex align-items-start mb-4">
                <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                  📍
                </div>
                <div>
                  <h6 className="fw-bold">Our Address</h6>
                  <p className="text-secondary mb-0">
                    A108 Adam Street, New York, NY 535022
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-4">
                <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                  📧
                </div>
                <div>
                  <h6 className="fw-bold">Email Us</h6>
                  <p className="text-secondary mb-0">info@blogy.com</p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-4">
                <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                  📞
                </div>
                <div>
                  <h6 className="fw-bold">Call Us</h6>
                  <p className="text-secondary mb-0">+1 5589 55488 55</p>
                </div>
              </div>

              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">Follow Us</h6>
                  <div className="d-flex gap-2">
                    <a href="#" className="btn btn-outline-primary btn-sm">Twitter</a>
                    <a href="#" className="btn btn-outline-primary btn-sm">Facebook</a>
                    <a href="#" className="btn btn-outline-primary btn-sm">Instagram</a>
                    <a href="#" className="btn btn-outline-primary btn-sm">LinkedIn</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-4">Send Message</h3>

                  {submitted && (
                    <div className="alert alert-success">
                      Thank you! Your message has been sent successfully.
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-bold">Your Name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-bold">Your Email</label>
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-bold">Subject</label>
                        <input
                          type="text"
                          className="form-control"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="How can we help?"
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-bold">Message</label>
                        <textarea
                          className="form-control"
                          rows="5"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Write your message here..."
                          required
                        ></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-primary px-4">
                          Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;