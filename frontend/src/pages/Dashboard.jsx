import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import BlogCard from '../components/BlogCard';
import Spinner from '../components/Spinner';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserBlogs = async () => {
      try {
        const response = await api.get('/blogs');
        // Filter blogs by the logged-in user
        const userBlogs = response.data.filter(blog => blog.author?._id === user.id);
        setBlogs(userBlogs);
      } catch (err) {
        setError('Failed to fetch your blogs');
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchUserBlogs();
    }
  }, [user]);

  if (loading) return <Spinner />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Welcome, {user.name}</h1>
          <p className="text-muted">Manage your blog posts</p>
        </div>
        <Link to="/create" className="btn btn-primary">Create New Post</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {blogs.length === 0 && !error ? (
        <div className="card text-center" style={{ padding: '3rem 2rem' }}>
          <h3 className="mb-2">You haven't written any posts yet.</h3>
          <p className="text-muted mb-4">Start sharing your thoughts with the world.</p>
          <Link to="/create" className="btn btn-primary">Write your first post</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
