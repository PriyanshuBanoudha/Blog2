import React, { useState, useEffect } from 'react';
import { getAllPosts, getAllUsers } from '../services/api';
import Hero from '../components/Hero';
import FeaturedPosts from '../components/FeaturedPosts';
import BlogCard from '../components/BlogCard';
import Sidebar from '../components/Sidebar';
import Pagination from '../components/Pagination';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsData, usersData] = await Promise.all([
          getAllPosts(),
          getAllUsers(),
        ]);
        setPosts(postsData);
        setUsers(usersData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getAuthor = (userId) => {
    return users.find((user) => user.id === userId);
  };

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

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
      {/* Hero Section */}
      <Hero
        title="Welcome to Blogy"
        subtitle="Your go-to source for the latest articles, tutorials, and news"
      />

      {/* Featured Posts */}
      <FeaturedPosts posts={posts} />

      {/* Main Content */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            {/* Blog Posts */}
            <div className="col-lg-8">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold mb-0">Latest Posts</h3>
                <span className="text-secondary">
                  Showing {indexOfFirstPost + 1}-
                  {Math.min(indexOfLastPost, posts.length)} of {posts.length}
                </span>
              </div>

              <div className="row g-4">
                {currentPosts.map((post) => (
                  <div key={post.id} className="col-md-6">
                    <BlogCard
                      post={post}
                      author={getAuthor(post.userId)}
                    />
                  </div>
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>

            {/* Sidebar */}
            <Sidebar />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;