import { Response } from 'express';
import { validationResult } from 'express-validator';
import { User } from '../models/User';
import { AuthRequest, generateToken } from '../middleware/auth';
import { AppError, asyncHandler } from '../middleware/errorHandler';

export const register = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new AppError('Validation failed', 400);
  }

  const { email, password, firstName, lastName, dateOfBirth, gender, height, weight, activityLevel } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError('User already exists with this email', 409);
  }

  // Create new user
  const user = new User({
    email,
    password,
    firstName,
    lastName,
    dateOfBirth,
    gender,
    height,
    weight,
    activityLevel: activityLevel || 'moderate',
  });

  await user.save();

  // Generate token
  const token = generateToken((user._id as any).toString());

  // Send response
  res.status(201).json({
    success: true,
    token,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      height: user.height,
      weight: user.weight,
      activityLevel: user.activityLevel,
    },
  });
});

export const login = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new AppError('Validation failed', 400);
  }

  const { email, password } = req.body;

  // Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401);
  }

  // Generate token
  const token = generateToken((user._id as any).toString());

  // Send response
  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      height: user.height,
      weight: user.weight,
      activityLevel: user.activityLevel,
      darkMode: user.darkMode,
    },
  });
});

export const getProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    throw new AppError('User not found', 404);
  }

  res.json({
    success: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      dateOfBirth: req.user.dateOfBirth,
      gender: req.user.gender,
      height: req.user.height,
      weight: req.user.weight,
      activityLevel: req.user.activityLevel,
      darkMode: req.user.darkMode,
      profilePicture: req.user.profilePicture,
      createdAt: req.user.createdAt,
    },
  });
});

export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new AppError('Validation failed', 400);
  }

  if (!req.userId) {
    throw new AppError('User not authenticated', 401);
  }

  const updates = req.body;
  const allowedUpdates = ['firstName', 'lastName', 'height', 'weight', 'activityLevel', 'darkMode', 'profilePicture'];
  const actualUpdates = Object.keys(updates).filter(key => allowedUpdates.includes(key));

  const user = await User.findById(req.userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  actualUpdates.forEach(update => {
    (user as any)[update] = updates[update];
  });

  await user.save();

  res.json({
    success: true,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      dateOfBirth: user.dateOfBirth,
      gender: user.gender,
      height: user.height,
      weight: user.weight,
      activityLevel: user.activityLevel,
      darkMode: user.darkMode,
      profilePicture: user.profilePicture,
    },
  });
});