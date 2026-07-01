import { useState, useEffect } from 'react';
import api from '../services/api';
import BlogCard from '../components/BlogCard';
import Spinner from '../components/Spinner';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get('/blogs');
        // I need to use setBlogs instead of parseInt. Fixing.
        setBlogs(response.data);
      } catch (err) {
        setError('Failed to fetch blogs');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="text-center mb-6">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Latest Posts</h1>
        <p className="text-muted">Discover the newest stories and insights.</p>
      </div>
      
      {error && <div className="alert alert-error">{error}</div>}
      
      {blogs.length === 0 && !error ? (
        <div className="text-center mt-4">
          <p>No blogs found. Be the first to create one!</p>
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

export default Home;
