const User = require('../models/User');
const AppError = require('../utils/AppError');

// @desc    Get all users (admin only)
// @route   GET /api/v1/users
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-__v');
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role (admin only)
// @route   PUT /api/v1/users/:id/role
exports.updateRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return next(new AppError('Invalid role. Must be "user" or "admin"', 400));
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    );

    if (!user) {
      return next(new AppError('User not found', 404));
    }

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
