const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { postValidation, commentValidation } = require('../middleware/validation');
const {
  createPost,
  getFeed,
  getAllPosts,
  getUserPosts,
  getPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
  deleteComment
} = require('../controllers/postController');

router.post('/', protect, postValidation, createPost);
router.get('/feed', protect, getFeed);
router.get('/', protect, getAllPosts);
router.get('/user/:id', protect, getUserPosts);
router.get('/:id', protect, getPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, likePost);
router.post('/:id/comments', protect, commentValidation, addComment);
router.delete('/:id/comments/:commentId', protect, deleteComment);

module.exports = router;
