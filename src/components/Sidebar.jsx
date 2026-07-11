import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllUsers } from '../services/api';

const Sidebar = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    fetchUsers();
  }, []);

  const categories = [
    { id: 1, name: 'Technology', count: 25 },
    { id: 2, name: 'Business', count: 18 },
    { id: 3, name: 'Lifestyle', count: 32 },
    { id: 4, name: 'Travel', count: 14 },
    { id: 5, name: 'Food', count: 21 },
    { id: 6, name: 'Health', count: 19 },
  ];

  const tags = [
    'JavaScript', 'React', 'Node.js', 'Python',
    'CSS', 'HTML', 'MongoDB', 'API',
    'Database', 'Cloud', 'DevOps', 'AI',
  ];

  return (
    <aside className="col-lg-4">
      {/* Search Widget */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-3">🔍 Search</h5>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-primary">Go</button>
          </div>
        </div>
      </div>

      {/* Categories Widget */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-3">📂 Categories</h5>
          <ul className="list-unstyled">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="d-flex justify-content-between align-items-center py-2 border-bottom"
              >
                <Link
                  to={`/category/${cat.id}`}
                  className="text-decoration-none text-dark"
                >
                  {cat.name}
                </Link>
                <span className="badge bg-primary rounded-pill">
                  {cat.count}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tags Widget */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-3">🏷️ Tags</h5>
          <div className="d-flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="badge bg-light text-dark border p-2"
                style={{ cursor: 'pointer' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Authors Widget */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-3">✍️ Top Authors</h5>
          {users.slice(0, 5).map((user) => (
            <div key={user.id} className="d-flex align-items-center mb-3">
              <img
                src={`https://i.pravatar.cc/50?img=${user.id}`}
                className="rounded-circle me-3"
                alt={user.name}
                width="50"
                height="50"
              />
              <div>
                <h6 className="mb-0 small fw-bold">{user.name}</h6>
                <small className="text-muted">{user.email}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;