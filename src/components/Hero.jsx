import React from 'react';

const Hero = ({ title, subtitle }) => {
  return (
    <section className="bg-dark text-white py-2">
      <div className="container py-4">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <h1 className="display-5 fw-bold mb-3">{title}</h1>
            <p className="lead text-secondary">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;