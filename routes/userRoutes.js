import express from 'express';

import {
    registerUser,
    loginUser,
    forgotPassword
} from '../controllers/userController.js';

const router = express.Router();

// Register Route
router.post('/register', registerUser);

// Login Route
router.post('/login', loginUser);

// Forgot Password Route
router.put('/forgot-password', forgotPassword);

export default router;