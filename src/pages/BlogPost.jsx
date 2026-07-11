import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  getPostById,
  getUserById,
  getAllPosts,
} from '../services/api';
import CommentSection from '../components/CommentSection';

const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const [postData, allPosts] = await Promise.all([
          getPostById(id),
          getAllPosts(),
        ]);

        setPost(postData);

        const authorData = await getUserById(postData.userId);
        setAuthor(authorData);

        const related = allPosts
          .filter(
            (p) => p.userId === postData.userId && p.id !== parseInt(id)
          )
          .slice(0, 3);
        setRelatedPosts(related);
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <h2>Post not found</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Post Header */}
      <section className="bg-dark text-white py-3">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none text-secondary">
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item active text-white">
                Post #{post.id}
              </li>
            </ol>
          </nav>

          <span className="badge bg-primary mb-3">Category {post.userId}</span>
          <h1 className="display-6 fw-bold mb-3">
            {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
          </h1>

          <div className="d-flex align-items-center">
            <img
              src={`https://i.pravatar.cc/50?img=${post.userId}`}
              className="rounded-circle me-3"
              alt={author?.name}
              width="50"
              height="50"
            />
            <div>
              <p className="mb-0 fw-bold">
                {author?.name || `Author ${post.userId}`}
              </p>
              <small className="text-secondary">
                {author?.email || 'blogger@blogy.com'}
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* Post Content */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {/* Featured Image */}
              <img
                src={`https://picsum.photos/seed/post${post.id}/1200/500`}
                className="img-fluid rounded mb-4 w-100"
                alt={post.title}
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />

              {/* Post Body */}
              <div className="post-content">
                <p className="lead text-secondary">
                  {post.body.charAt(0).toUpperCase() + post.body.slice(1)}
                </p>

                <p className="text-secondary">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Sed do eiusmod tempor incididunt ut labore et dolore magna
                  aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                  ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>

                <p className="text-secondary">
                  Duis aute irure dolor in reprehenderit in voluptate velit
                  esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>

                <blockquote className="blockquote border-start border-primary border-4 ps-4 my-4">
                  <p className="fst-italic text-secondary">
                    "The only way to do great work is to love what you do."
                  </p>
                  <footer className="blockquote-footer">
                    Someone famous
                  </footer>
                </blockquote>

                <p className="text-secondary">
                  Sed ut perspiciatis unde omnis iste natus error sit
                  voluptatem accusantium doloremque laudantium, totam rem
                  aperiam, eaque ipsa quae ab illo inventore veritatis et
                  quasi architecto beatae vitae dicta sunt explicabo.
                </p>
              </div>

              {/* Share & Tags */}
              <div className="d-flex justify-content-between align-items-center py-4 border-top border-bottom mt-4">
                <div>
                  <span className="fw-bold me-2">Tags:</span>
                  <span className="badge bg-light text-dark border me-1">React</span>
                  <span className="badge bg-light text-dark border me-1">JavaScript</span>
                  <span className="badge bg-light text-dark border me-1">Blog</span>
                </div>
                <div>
                  <span className="fw-bold me-2">Share:</span>
                  <button className="btn btn-outline-primary btn-sm me-1">Twitter</button>
                  <button className="btn btn-outline-primary btn-sm me-1">Facebook</button>
                  <button className="btn btn-outline-primary btn-sm">LinkedIn</button>
                </div>
              </div>

              {/* Author Box */}
              <div className="card border-0 shadow-sm my-4">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <img
                      src={`https://i.pravatar.cc/100?img=${post.userId}`}
                      className="rounded-circle me-4"
                      alt={author?.name}
                      width="100"
                      height="100"
                    />
                    <div>
                      <h5 className="fw-bold mb-1">
                        {author?.name || `Author ${post.userId}`}
                      </h5>
                      <p className="text-secondary mb-2">
                        {author?.company?.name || 'Blogger'}
                      </p>
                      <p className="small text-secondary mb-0">
                        {author?.address?.city || 'New York'},{' '}
                        {author?.address?.street || '123 Main St'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comments */}
              <CommentSection postId={id} />
            </div>

            {/* Sidebar */}
            <aside className="col-lg-4">
              {/* Related Posts */}
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="card-title fw-bold mb-3">Related Posts</h5>
                  {relatedPosts.map((rp) => (
                    <div key={rp.id} className="d-flex mb-3">
                      <img
                        src={`https://picsum.photos/seed/rel${rp.id}/100/100`}
                        className="rounded me-3"
                        alt={rp.title}
                        width="80"
                        height="80"
                        style={{ objectFit: 'cover' }}
                      />
                      <div>
                        <Link
                          to={`/post/${rp.id}`}
                          className="text-decoration-none text-dark fw-bold small"
                        >
                          {rp.title.charAt(0).toUpperCase() +
                            rp.title.slice(1)}
                        </Link>
                        <p className="text-secondary small mb-0">
                          {rp.body.substring(0, 50)}...
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;