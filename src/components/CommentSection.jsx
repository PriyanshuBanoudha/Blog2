import React, { useState, useEffect } from "react";
import { getCommentsByPostId } from "../services/api";

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState({
    name: "",
    email: "",
    body: "",
  });

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getCommentsByPostId(postId);
        setComments(data);
      } catch (error) {
        console.error("Error fetching comments:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const comment = {
      id: comments.length + 1,
      postId: parseInt(postId),
      name: newComment.name,
      email: newComment.email,
      body: newComment.body,
    };
    setComments([comment, ...comments]);
    setNewComment({ name: "", email: "", body: "" });
  };

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <section className="mt-5">
      <h4 className="fw-bold mb-4">💬 Comments ({comments.length})</h4>

      {/* Comment Form */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Leave a Comment</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name *"
                  value={newComment.name}
                  onChange={(e) =>
                    setNewComment({ ...newComment, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email *"
                  value={newComment.email}
                  onChange={(e) =>
                    setNewComment({ ...newComment, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Your Comment *"
                  value={newComment.body}
                  onChange={(e) =>
                    setNewComment({ ...newComment, body: e.target.value })
                  }
                  required
                ></textarea>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary">
                  Post Comment
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Comments List */}
      <div className="comments-list">
        {comments.map((comment) => (
          <div key={comment.id} className="card border-0 shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex align-items-start">
                <img
                  src={`https://i.pravatar.cc/50?img=${comment.id}`}
                  className="rounded-circle me-3"
                  alt={comment.name}
                  width="50"
                  height="50"
                />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="mb-0 fw-bold">{comment.name}</h6>
                    <small className="text-muted">{comment.email}</small>
                  </div>
                  <p className="text-secondary mb-0">{comment.body}</p>
                  <button className="btn btn-sm btn-link text-decoration-none p-0 mt-2">
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommentSection;
