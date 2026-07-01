import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Calendar, User, Edit, Trash2, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import Spinner from '../components/Spinner';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data);
      } catch (err) {
        setError('Blog not found or failed to fetch');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setIsDeleting(true);
      try {
        await api.delete(`/blogs/${id}`);
        navigate('/dashboard');
      } catch (err) {
        setError('Failed to delete blog');
        setIsDeleting(false);
      }
    }
  };

  if (loading) return <Spinner />;
  
  if (error || !blog) return (
    <div className="text-center mt-6">
      <div className="alert alert-error">{error}</div>
      <Link to="/" className="btn btn-primary">Return Home</Link>
    </div>
  );

  const isAuthor = user && blog.author && user.id === blog.author._id;

  const date = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--primary)', fontWeight: '500' }}>
        <ArrowLeft size={18} /> Back to Home
      </Link>
      
      <div className="card" style={{ padding: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: '1.2' }}>{blog.title}</h1>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={18} />
              <span>{blog.author?.name || 'Unknown Author'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} />
              <span>{date}</span>
            </div>
          </div>
          
          {isAuthor && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to={`/edit/${blog._id}`} className="btn btn-secondary btn-sm">
                <Edit size={16} /> Edit
              </Link>
              <button onClick={handleDelete} className="btn btn-danger btn-sm" disabled={isDeleting}>
                <Trash2 size={16} /> {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          )}
        </div>
        
        <div style={{ fontSize: '1.1rem', lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--text-main)' }}>
          {blog.content}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
