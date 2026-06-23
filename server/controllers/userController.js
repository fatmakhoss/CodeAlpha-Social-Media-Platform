const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');

const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
    .populate('followers', 'username avatar bio')
    .populate('following', 'username avatar bio');

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
      data: {}
    });
  }

  res.json({
    success: true,
    message: 'User profile retrieved',
    data: { user }
  });
});

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } })
    .select('username avatar bio followers following');

  res.json({
    success: true,
    message: 'Users retrieved',
    data: { users }
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { bio, avatar } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { bio, avatar },
    { new: true, runValidators: true }
  ).populate('followers', 'username avatar')
   .populate('following', 'username avatar');

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: { user }
  });
});

const followUser = asyncHandler(async (req, res) => {
  const userToFollow = await User.findById(req.params.id);
  const currentUser = await User.findById(req.user._id);

  if (!userToFollow) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
      data: {}
    });
  }

  if (userToFollow._id.toString() === currentUser._id.toString()) {
    return res.status(400).json({
      success: false,
      message: 'You cannot follow yourself',
      data: {}
    });
  }

  if (currentUser.following.includes(userToFollow._id)) {
    return res.status(400).json({
      success: false,
      message: 'You already follow this user',
      data: {}
    });
  }

  currentUser.following.push(userToFollow._id);
  userToFollow.followers.push(currentUser._id);
  await currentUser.save();
  await userToFollow.save();

  res.json({
    success: true,
    message: 'User followed successfully',
    data: {}
  });
});

const unfollowUser = asyncHandler(async (req, res) => {
  const userToUnfollow = await User.findById(req.params.id);
  const currentUser = await User.findById(req.user._id);

  if (!userToUnfollow) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
      data: {}
    });
  }

  if (!currentUser.following.includes(userToUnfollow._id)) {
    return res.status(400).json({
      success: false,
      message: 'You do not follow this user',
      data: {}
    });
  }

  currentUser.following = currentUser.following.filter(
    id => id.toString() !== userToUnfollow._id.toString()
  );
  userToUnfollow.followers = userToUnfollow.followers.filter(
    id => id.toString() !== currentUser._id.toString()
  );
  await currentUser.save();
  await userToUnfollow.save();

  res.json({
    success: true,
    message: 'User unfollowed successfully',
    data: {}
  });
});

const getFollowers = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).populate('followers', 'username avatar bio');
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
      data: {}
    });
  }

  res.json({
    success: true,
    message: 'Followers retrieved',
    data: { followers: user.followers }
  });
});

const getFollowing = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).populate('following', 'username avatar bio');
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
      data: {}
    });
  }

  res.json({
    success: true,
    message: 'Following retrieved',
    data: { following: user.following }
  });
});

module.exports = {
  getUserProfile,
  getAllUsers,
  updateProfile,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing
};
