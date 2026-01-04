const User = require('../models/User');
const generateTokens = require('../utils/generateTokens');
const jwt = require('jsonwebtoken');

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            res.status(400);
            throw new Error('User already exists');
        }

        const user = await User.create({ name, email, password });

        if (user) {
            const accessToken = generateTokens(res, user._id);
            res.status(201).json({
                success: true,
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                accessToken
            });
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            res.status(401);
            throw new Error('Invalid email or password');
        }

        // Check if account is locked
        if (user.lockUntil && user.lockUntil > Date.now()) {
            res.status(401);
            throw new Error(`Account is locked. Try again in ${Math.ceil((user.lockUntil - Date.now()) / 60000)} minutes`);
        }

        if (await user.matchPassword(password)) {
            // Reset attempts on successful login
            await user.updateOne({ $set: { loginAttempts: 0 }, $unset: { lockUntil: 1 } });

            const accessToken = generateTokens(res, user._id);
            res.json({
                success: true,
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                accessToken
            });
        } else {
            // Increment failed attempts
            await user.incrementLoginAttempts();
            res.status(401);
            throw new Error('Invalid email or password');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Refresh Access Token
// @route   POST /api/auth/refresh
// @access  Public
const refreshAccessToken = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            res.status(401);
            throw new Error('Not authorized, no refresh token');
        }

        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const user = await User.findById(decoded.userId);

        if (!user) {
            res.status(401);
            throw new Error('User not found');
        }

        const accessToken = generateTokens(res, user._id);
        res.json({ success: true, accessToken });
    } catch (error) {
        res.status(401);
        next(new Error('Not authorized, refresh token failed'));
    }
};

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Private
const logoutUser = (req, res) => {
    res.cookie('refreshToken', '', {
        httpOnly: true,
        expires: new Date(0)
    });
    res.status(200).json({ success: true, message: 'Logged out successfully' });
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
    res.json({
        success: true,
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
    });
};

module.exports = {
    registerUser,
    authUser,
    logoutUser,
    refreshAccessToken,
    getUserProfile
};
