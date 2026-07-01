import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import './BlogCard.css';

const BlogCard = ({ blog }) => {
  const date = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="blog-card">
      <div className="blog-card-content">
        <Link to={`/blogs/${blog._id}`}>
          <h2 className="blog-card-title">{blog.title}</h2>
        </Link>
        <p className="blog-card-excerpt">
          {blog.content.length > 120 ? `${blog.content.substring(0, 120)}...` : blog.content}
        </p>
      </div>
      <div className="blog-card-footer">
        <div className="meta-item">
          <User size={14} />
          <span>{blog.author?.name || 'Unknown Author'}</span>
        </div>
        <div className="meta-item">
          <Calendar size={14} />
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
