import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ post, imageUrl, author }) => {
  return (
    <article className="card h-100 shadow-sm border-0">
      <div className="overflow-hidden">
        <img
          src={imageUrl || `https://picsum.photos/seed/${post.id}/800/400`}
          className="card-img-top"
          alt={post.title}
          style={{ height: '200px', objectFit: 'cover' }}
        />
      </div>

      <div className="card-body d-flex flex-column">
        <div className="mb-2">
          <span className="badge bg-primary me-2">
            Category {post.userId}
          </span>
          <small className="text-muted">
            Post #{post.id}
          </small>
        </div>

        <h5 className="card-title">
          <Link
            to={`/post/${post.id}`}
            className="text-decoration-none text-dark"
          >
            {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
          </Link>
        </h5>

        <p className="card-text text-secondary flex-grow-1">
          {post.body.charAt(0).toUpperCase() + post.body.slice(1)}...
        </p>

        <div className="d-flex align-items-center mt-3">
          <img
            src={`https://i.pravatar.cc/40?img=${post.userId}`}
            className="rounded-circle me-2"
            alt={author?.name || 'Author'}
            width="40"
            height="40"
          />
          <div>
            <small className="fw-bold d-block">
              {author?.name || `Author ${post.userId}`}
            </small>
            <small className="text-muted">Blogger</small>
          </div>
        </div>

        <Link
          to={`/post/${post.id}`}
          className="btn btn-outline-primary mt-3"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;