const express = require('express');
const router = express.Router();
const {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} = require('../controllers/blogController');
const auth = require('../middleware/authMiddleware');

router.route('/').get(getAllBlogs).post(auth, createBlog);
router.route('/:id').get(getBlogById).put(auth, updateBlog).delete(auth, deleteBlog);

module.exports = router;
