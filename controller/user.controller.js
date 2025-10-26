const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');
const User = require('../model/user.model');
const catchHandler = require('../utils/catchHandler');
const responseHandler = require('../utils/responseHandler');

// Sign up a new user
const signUpController = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email, password });
        const saltRounds = parseInt(process.env.SALT_ROUNDS) || 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        newUser.password = hashedPassword;
        await newUser.save();
        return responseHandler(res, 201, {}, 'User registered successfully');
    } catch (error) {
        logger.error('Error signing up user:', error);
        return catchHandler(res)(error);
    }
};

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return responseHandler(res, 404, {}, 'User not found');
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return responseHandler(res, 401, {}, 'Invalid credentials');
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return responseHandler(res, 200, { token }, 'Login successful');
    } catch (error) {
        logger.error('Error logging in user:', error);
        return catchHandler(res)(error);
    }
};

module.exports = { signUpController, loginController };