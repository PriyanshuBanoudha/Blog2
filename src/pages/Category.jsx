import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getAllPosts, getAllUsers } from '../services/api';
import BlogCard from '../components/BlogCard';
import Sidebar from '../components/Sidebar';

const Category = () => {
  const { id } = useParams();
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryNames = {
    1: 'Technology',
    2: 'Business',
    3: 'Lifestyle',
    4: 'Travel',
    5: 'Food',
    6: 'Health',
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsData, usersData] = await Promise.all([
          getAllPosts(),
          getAllUsers(),
        ]);

        const filteredPosts = postsData.filter(
          (post) => post.userId === parseInt(id)
        );

        setPosts(filteredPosts);
        setUsers(usersData);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const getAuthor = (userId) => users.find((user) => user.id === userId);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Category Header */}
      <section className="bg-dark text-white py-1">
        <div className="container">
          <h1 className="display-6 fw-bold">
             {categoryNames[id] || `Category ${id}`}
          </h1>
          {/* <p className="text-secondary">
            Showing {posts.length} posts in this category
          </p> */}
        </div>
      </section>

      {/* Posts */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {posts.length === 0 ? (
                <div className="text-center py-5">
                  <h4>No posts found in this category</h4>
                </div>
              ) : (
                <div className="row g-4">
                  {posts.map((post) => (
                    <div key={post.id} className="col-md-6">
                      <BlogCard post={post} author={getAuthor(post.userId)} />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Sidebar />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Category;