import TeamMember from '../models/TeamMember.js';
import { validationResult } from 'express-validator';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

// Helper function to handle validation errors
const handleValidationErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => error.msg);
    throw new AppError(errorMessages.join('. '), 400);
  }
};

// @desc    Get all team members
// @route   GET /api/team
// @access  Public
export const getTeamMembers = asyncHandler(async (req, res) => {
  const { role, active } = req.query;
  let query = {};

  // Filter by role if specified
  if (role) {
    query.role = role;
  }

  // Public users can only see active members; admins may filter by status.
  if (req.user?.role === 'admin' && active !== undefined) {
    query.isActive = active === 'true';
  } else {
    query.isActive = true;
  }

  const teamMembers = await TeamMember.find(query).sort({ order: 1, createdAt: 1 });

  res.status(200).json({
    success: true,
    count: teamMembers.length,
    data: teamMembers
  });
});

// @desc    Get single team member
// @route   GET /api/team/:id
// @access  Public
export const getTeamMember = asyncHandler(async (req, res) => {
  const teamMember = await TeamMember.findById(req.params.id);

  if (!teamMember) {
    throw new AppError('Team member not found', 404);
  }

  // Check if member is active (for public access)
  if (!teamMember.isActive && (!req.user || req.user.role !== 'admin')) {
    throw new AppError('Team member not found', 404);
  }

  res.status(200).json({
    success: true,
    data: teamMember
  });
});

// @desc    Create team member
// @route   POST /api/team
// @access  Private/Admin
export const createTeamMember = asyncHandler(async (req, res) => {
  handleValidationErrors(req);

  const teamMember = await TeamMember.create(req.body);

  res.status(201).json({
    success: true,
    data: teamMember
  });
});

// @desc    Update team member
// @route   PUT /api/team/:id
// @access  Private/Admin
export const updateTeamMember = asyncHandler(async (req, res) => {
  handleValidationErrors(req);

  const teamMember = await TeamMember.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  if (!teamMember) {
    throw new AppError('Team member not found', 404);
  }

  res.status(200).json({
    success: true,
    data: teamMember
  });
});

// @desc    Delete team member
// @route   DELETE /api/team/:id
// @access  Private/Admin
export const deleteTeamMember = asyncHandler(async (req, res) => {
  const teamMember = await TeamMember.findById(req.params.id);

  if (!teamMember) {
    throw new AppError('Team member not found', 404);
  }

  // Soft delete - just set isActive to false
  teamMember.isActive = false;
  await teamMember.save();

  res.status(200).json({
    success: true,
    message: 'Team member deactivated successfully'
  });
});

// @desc    Permanently delete team member
// @route   DELETE /api/team/:id/permanent
// @access  Private/Admin
export const permanentDeleteTeamMember = asyncHandler(async (req, res) => {
  const teamMember = await TeamMember.findById(req.params.id);

  if (!teamMember) {
    throw new AppError('Team member not found', 404);
  }

  await TeamMember.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Team member permanently deleted'
  });
});

// @desc    Get team members by role
// @route   GET /api/team/role/:role
// @access  Public
export const getTeamMembersByRole = asyncHandler(async (req, res) => {
  const { role } = req.params;
    
  const teamMembers = await TeamMember.getByRole(role);

  res.status(200).json({
    success: true,
    count: teamMembers.length,
    data: teamMembers
  });
});

// @desc    Update team member order
// @route   PUT /api/team/:id/order
// @access  Private/Admin
export const updateTeamMemberOrder = asyncHandler(async (req, res) => {
  let { order } = req.body;

  if (order !== undefined && order !== null) {
    order = Number(order);
  }

  if (typeof order !== 'number' || isNaN(order)) {
    throw new AppError('Order must be a number', 400);
  }

  const teamMember = await TeamMember.findByIdAndUpdate(
    req.params.id,
    { order },
    { new: true, runValidators: true }
  );

  if (!teamMember) {
    throw new AppError('Team member not found', 404);
  }

  res.status(200).json({
    success: true,
    data: teamMember
  });
});

// @desc    Reactivate team member
// @route   PUT /api/team/:id/reactivate
// @access  Private/Admin
export const reactivateTeamMember = asyncHandler(async (req, res) => {
  const teamMember = await TeamMember.findByIdAndUpdate(
    req.params.id,
    { isActive: true },
    { new: true }
  );

  if (!teamMember) {
    throw new AppError('Team member not found', 404);
  }

  res.status(200).json({
    success: true,
    data: teamMember
  });
});

// @desc    Get team statistics
// @route   GET /api/team/stats
// @access  Private/Admin
export const getTeamStats = asyncHandler(async (req, res) => {
  const totalMembers = await TeamMember.countDocuments();
  const activeMembers = await TeamMember.countDocuments({ isActive: true });
  const inactiveMembers = await TeamMember.countDocuments({ isActive: false });

  // Count by roles
  const roleStats = await TeamMember.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$role', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  const stats = {
    total: totalMembers,
    active: activeMembers,
    inactive: inactiveMembers,
    roles: roleStats.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {})
  };

  res.status(200).json({
    success: true,
    data: stats
  });
});