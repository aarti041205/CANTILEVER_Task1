import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} BlogTech. All rights reserved.</p>
        <p className="footer-subtext">Built with React, Node.js, Express, and MongoDB.</p>
      </div>
    </footer>
  );
};

export default Footer;
