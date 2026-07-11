import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedPosts = ({ posts }) => {
  if (!posts || posts.length === 0) return null;

  const featured = posts.slice(0, 3);

  return (
    <section className="py-5">
      <div className="container">
        <div className="section-title mb-4">
          <h2 className="fw-bold">Featured Posts</h2>
          <p className="text-secondary">
            Check out our latest featured articles
          </p>
        </div>

        <div className="row g-4">
          {featured.map((post, index) => (
            <div
              key={post.id}
              className={`col-lg-4 col-md-6 ${
                index === 0 ? 'col-lg-4' : ''
              }`}
            >
              <div
                className={`card h-100 border-0 shadow-sm ${
                  index === 0 ? 'border-start border-primary border-4' : ''
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/featured${post.id}/800/400`}
                    className="card-img-top"
                    alt={post.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                </div>
                <div className="card-body">
                  <span className="badge bg-primary mb-2">Featured</span>
                  <h6 className="card-title">
                    <Link
                      to={`/post/${post.id}`}
                      className="text-decoration-none text-dark"
                    >
                      {post.title.charAt(0).toUpperCase() +
                        post.title.slice(1)}
                    </Link>
                  </h6>
                  <p className="card-text text-secondary small">
                    {post.body.substring(0, 80)}...
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;