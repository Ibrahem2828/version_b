import Project from '../models/Project.js';
import { validationResult } from 'express-validator';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';

const MAX_PAGE_LIMIT = 50;
const ACTIVE_PROJECT_FILTER = { deletedAt: null };
const ALLOWED_PROJECT_FIELDS = [
  'title',
  'description',
  'images',
  'category',
  'technologies',
  'links',
  'client',
  'duration',
  'teamMembers',
  'status',
  'featured',
  'order',
  'isPublic',
  'completedAt'
];

// Helper function to handle validation errors
const handleValidationErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => error.msg);
    throw new AppError(errorMessages.join('. '), 400);
  }
};

const getPagination = ({ page, limit }) => {
  const requestedPage = parseInt(page, 10);
  const requestedLimit = parseInt(limit, 10);
  const pageNum = Number.isNaN(requestedPage) ? 1 : Math.max(requestedPage, 1);
  const limitNum = Number.isNaN(requestedLimit) ? 10 : Math.min(Math.max(requestedLimit, 1), MAX_PAGE_LIMIT);

  return {
    pageNum,
    limitNum,
    skip: (pageNum - 1) * limitNum
  };
};

const pickAllowedProjectData = (body) => ALLOWED_PROJECT_FIELDS.reduce((data, field) => {
  if (Object.prototype.hasOwnProperty.call(body, field)) {
    data[field] = body[field];
  }

  return data;
}, {});

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
export const getProjects = asyncHandler(async (req, res) => {
  const { category, featured, status, limit, page, sort } = req.query;
  let query = { ...ACTIVE_PROJECT_FILTER };

  // For public access, only show public projects
  if (!req.user || req.user.role !== 'admin') {
    query.isPublic = true;
  }

  // Filter by category
  if (category) {
    query.category = category;
  }

  // Filter by featured
  if (featured !== undefined) {
    query.featured = featured === 'true';
  }

  // Filter by status
  if (status) {
    query.status = status;
  }

  const { pageNum, limitNum, skip } = getPagination({ page, limit });

  // Sorting
  let sortOption = { order: 1, createdAt: -1 };
  if (sort) {
    switch (sort) {
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
      case 'oldest':
        sortOption = { createdAt: 1 };
        break;
      case 'order':
        sortOption = { order: 1, createdAt: -1 };
        break;
      case 'views':
        sortOption = { 'stats.views': -1 };
        break;
      default:
        sortOption = { order: 1, createdAt: -1 };
    }
  }

  const projects = await Project.find(query)
    .populate('teamMembers', 'name role image')
    .sort(sortOption)
    .skip(skip)
    .limit(limitNum);

  const total = await Project.countDocuments(query);

  res.status(200).json({
    success: true,
    count: projects.length,
    total,
    pages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: projects
  });
});

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
export const getProject = asyncHandler(async (req, res) => {
  let project;

  // Check if the ID is a MongoDB ObjectId or a slug
  if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    project = await Project.findOne({ _id: req.params.id, ...ACTIVE_PROJECT_FILTER })
      .populate('teamMembers', 'name role image');
  } else {
    project = await Project.findOne({ slug: req.params.id, ...ACTIVE_PROJECT_FILTER })
      .populate('teamMembers', 'name role image');
  }

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  // Check if project is public (for non-admin users)
  if (!project.isPublic && (!req.user || req.user.role !== 'admin')) {
    throw new AppError('Project not found', 404);
  }

  // Increment views for public access
  if (!req.user || req.user.role !== 'admin') {
    await project.incrementViews();
  }

  res.status(200).json({
    success: true,
    data: project
  });
});

// @desc    Create project
// @route   POST /api/projects
// @access  Private/Admin
export const createProject = asyncHandler(async (req, res) => {
  handleValidationErrors(req);

  const project = await Project.create(pickAllowedProjectData(req.body));

  res.status(201).json({
    success: true,
    data: project
  });
});

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private/Admin
export const updateProject = asyncHandler(async (req, res) => {
  handleValidationErrors(req);

  const project = await Project.findOne({ _id: req.params.id, ...ACTIVE_PROJECT_FILTER });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  Object.assign(project, pickAllowedProjectData(req.body));
  await project.save();
  await project.populate('teamMembers', 'name role image');

  res.status(200).json({
    success: true,
    data: project
  });
});
// @desc    Soft delete project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, ...ACTIVE_PROJECT_FILTER });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  project.deletedAt = new Date();
  project.isPublic = false;
  await project.save();

  res.status(200).json({
    success: true,
    message: 'Project soft deleted successfully'
  });
});


// @desc    Permanently delete project
// @route   DELETE /api/projects/:id/permanent
// @access  Private/Admin
export const permanentDeleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  await Project.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Project permanently deleted'
  });
});

// @desc    Get featured projects
// @route   GET /api/projects/featured
// @access  Public
export const getFeaturedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.getFeatured()
    .populate('teamMembers', 'name role image');

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects
  });
});

// @desc    Get projects by category
// @route   GET /api/projects/category/:category
// @access  Public
export const getProjectsByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;
  const { limit, page } = req.query;

  const { pageNum, limitNum, skip } = getPagination({ page, limit });

  const projects = await Project.getByCategory(category)
    .populate('teamMembers', 'name role image')
    .skip(skip)
    .limit(limitNum);

  const total = await Project.countDocuments({ category, isPublic: true, ...ACTIVE_PROJECT_FILTER });

  res.status(200).json({
    success: true,
    count: projects.length,
    total,
    pages: Math.ceil(total / limitNum),
    currentPage: pageNum,
    data: projects
  });
});

// @desc    Toggle project featured status
// @route   PUT /api/projects/:id/featured
// @access  Private/Admin
export const toggleFeatured = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, ...ACTIVE_PROJECT_FILTER });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  project.featured = !project.featured;
  await project.save();

  res.status(200).json({
    success: true,
    data: project
  });
});

// @desc    Update project order
// @route   PUT /api/projects/:id/order
// @access  Private/Admin
export const updateProjectOrder = asyncHandler(async (req, res) => {
  let { order } = req.body;

  if (order !== undefined && order !== null) {
    order = Number(order);
  }

  if (typeof order !== 'number' || isNaN(order)) {
    throw new AppError('Order must be a number', 400);
  }

  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, ...ACTIVE_PROJECT_FILTER },
    { order },
    { new: true, runValidators: true }
  );

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  res.status(200).json({
    success: true,
    data: project
  });
});

// @desc    Get project statistics
// @route   GET /api/projects/stats
// @access  Private/Admin
export const getProjectStats = asyncHandler(async (req, res) => {
  const totalProjects = await Project.countDocuments(ACTIVE_PROJECT_FILTER);
  const publicProjects = await Project.countDocuments({ isPublic: true, ...ACTIVE_PROJECT_FILTER });
  const featuredProjects = await Project.countDocuments({ featured: true, isPublic: true, ...ACTIVE_PROJECT_FILTER });
  const deletedProjects = await Project.countDocuments({ deletedAt: { $ne: null } });
    
  // Count by category
  const categoryStats = await Project.aggregate([
    { $match: { isPublic: true, deletedAt: null } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  // Count by status
  const statusStats = await Project.aggregate([
    { $match: ACTIVE_PROJECT_FILTER },
    { $group: { _id: '$status', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  // Total views
  const viewsStats = await Project.aggregate([
    { $match: { isPublic: true, deletedAt: null } },
    { $group: { _id: null, totalViews: { $sum: '$stats.views' } } }
  ]);

  const stats = {
    total: totalProjects,
    public: publicProjects,
    featured: featuredProjects,
    deleted: deletedProjects,
    hidden: totalProjects - publicProjects,
    totalViews: viewsStats[0]?.totalViews || 0,
    categories: categoryStats.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {}),
    statuses: statusStats.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {})
  };

  res.status(200).json({
    success: true,
    data: stats
  });
});

// @desc    Restore soft deleted project
// @route   PUT /api/projects/:id/restore
// @access  Private/Admin
export const restoreProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { deletedAt: null, isPublic: true },
    { new: true }
  );

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  res.status(200).json({
    success: true,
    data: project
  });
});