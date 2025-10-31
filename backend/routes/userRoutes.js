import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import Admin from '../Model/Admin.js';
import Login from '../Model/Login.js'; // Import the Login model
import verifyToken from '../middlewares/verifyToken.js';
const router = express.Router();

dotenv.config();

// Signup endpoint
router.post('/signup', async (req, res) => {
    const { full_name, email, password } = req.body;

    try {
        // Check if the user already exists
        const existingUser = await Login.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user
        const newUser = await Login.create({
            full_name,
            email,
            password: hashedPassword,
        });

        // Generate a token
        const token = jwt.sign(
            { id: newUser.id, role: newUser.role },
            process.env.JWT_SECRET || 'default-secret-key',
            { expiresIn: '1h' }
        );

        res.status(201).json({ token, role: newUser.role });
    } catch (error) {
        console.error('Error during signup:', error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Login endpoint
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const admin = await Admin.findOne({ where: { email } });
        if (admin) {
            const isMatch = await bcrypt.compare(password, admin.password);
            if (isMatch) {
                const token = jwt.sign(
                  { id: admin.id, role: 'admin' },
                  process.env.JWT_SECRET || 'default-secret-key',
                  { expiresIn: '1h' }
                );
                console.log('Admin token:', token);
                return res.json({ token, role: 'admin' });
            }
        }

        const user = await Login.findOne({ where: { email } });
        if (user) {
            const isMatch = await bcrypt.compare(password, user.password);
            if (isMatch) {
                const token = jwt.sign(
                  { id: user.id, role: 'user' },
                  process.env.JWT_SECRET || 'default-secret-key',
                  { expiresIn: '1h' }
                );
                console.log('User token:', token);
                return res.json({ token, role: 'user' });
            }
        }

        return res.status(401).json({ error: 'Invalid email or password' });
    } catch (error) {
        console.error('Error during login:', error.message);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;