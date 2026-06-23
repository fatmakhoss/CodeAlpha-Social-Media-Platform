const Post = require('../models/Post');
const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');

const createPost = asyncHandler(async (req, res) => {
  const { content, image } = req.body;
  const post = await Post.create({ user: req.user._id, content, image });
  await post.populate('user', 'username avatar');

  res.status(201).json({
    success: true,
    message: 'Post created successfully',
    data: { post }
  });
});

const getFeed = asyncHandler(async (req, res) => {
  const currentUser = await User.findById(req.user._id);
  const followingIds = [...currentUser.following, req.user._id];

  const posts = await Post.find({ user: { $in: followingIds } })
    .populate('user', 'username avatar')
    .populate('comments.user', 'username avatar')
    .populate('likes', 'username avatar')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    message: 'Feed retrieved',
    data: { posts }
  });
});

const getAllPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find()
    .populate('user', 'username avatar')
    .populate('comments.user', 'username avatar')
    .populate('likes', 'username avatar')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    message: 'Posts retrieved',
    data: { posts }
  });
});

const getUserPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ user: req.params.id })
    .populate('user', 'username avatar')
    .populate('comments.user', 'username avatar')
    .populate('likes', 'username avatar')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    message: 'User posts retrieved',
    data: { posts }
  });
});

const getPost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate('user', 'username avatar')
    .populate('comments.user', 'username avatar')
    .populate('likes', 'username avatar');

  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found',
      data: {}
    });
  }

  res.json({
    success: true,
    message: 'Post retrieved',
    data: { post }
  });
});

const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found',
      data: {}
    });
  }

  if (post.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to update this post',
      data: {}
    });
  }

  const { content, image } = req.body;
  post.content = content || post.content;
  post.image = image !== undefined ? image : post.image;
  await post.save();
  await post.populate('user', 'username avatar');

  res.json({
    success: true,
    message: 'Post updated successfully',
    data: { post }
  });
});

const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found',
      data: {}
    });
  }

  if (post.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this post',
      data: {}
    });
  }

  await post.deleteOne();
  res.json({
    success: true,
    message: 'Post deleted successfully',
    data: {}
  });
});

const likePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found',
      data: {}
    });
  }

  if (post.likes.includes(req.user._id)) {
    post.likes = post.likes.filter(id => id.toString() !== req.user._id.toString());
    await post.save();
    return res.json({
      success: true,
      message: 'Post unliked',
      data: {}
    });
  }

  post.likes.push(req.user._id);
  await post.save();

  res.json({
    success: true,
    message: 'Post liked',
    data: {}
  });
});

const addComment = asyncHandler(async (req, res) => {
  const { text } = req.body;
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found',
      data: {}
    });
  }

  post.comments.push({ user: req.user._id, text });
  await post.save();
  await post.populate('comments.user', 'username avatar');

  res.status(201).json({
    success: true,
    message: 'Comment added successfully',
    data: { post }
  });
});

const deleteComment = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found',
      data: {}
    });
  }

  const comment = post.comments.id(req.params.commentId);
  if (!comment) {
    return res.status(404).json({
      success: false,
      message: 'Comment not found',
      data: {}
    });
  }

  if (comment.user.toString() !== req.user._id.toString() && post.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Not authorized to delete this comment',
      data: {}
    });
  }

  post.comments.pull({ _id: req.params.commentId });
  await post.save();

  res.json({
    success: true,
    message: 'Comment deleted successfully',
    data: {}
  });
});

module.exports = {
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
};
