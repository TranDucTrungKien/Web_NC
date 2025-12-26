const express = require('express');
const router = express.Router();
const {
  getBlogs,
  getBlog,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
  getRecentBlogs,
  getBlogCategories,
  getBlogTags
} = require('../controllers/blog.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public routes
router.get('/', getBlogs);
router.get('/recent', getRecentBlogs);
router.get('/categories', getBlogCategories);
router.get('/tags', getBlogTags);
router.get('/slug/:slug', getBlogBySlug);
router.get('/:id', getBlog);

// Admin routes
router.post('/', protect, authorize('admin'), createBlog);
router.put('/:id', protect, authorize('admin'), updateBlog);
router.delete('/:id', protect, authorize('admin'), deleteBlog);

module.exports = router;
