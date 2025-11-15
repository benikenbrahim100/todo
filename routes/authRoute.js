const User = require('../DataLayer/users');
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');


router.post('/register', async (req, res) => {
    const { username, email, password } = req.body; 
    try {
        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ email }] });
        if (existingUser) {
            return res.status(400).json({ message: 'Username or email already in use' });
        }
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Create a new user
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
        
        const accessToken = jwt.sign(
            { userId: newUser._id, roles: newUser.roles },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );
        const refeshToken = jwt.sign(
            { userId: newUser._id },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: '7d' }
        );

        /// envois des cokies au frontend:
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 15 * 60 * 1000 // 15 minutes
        });
        res.cookie('refreshToken', refeshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        console.log('success registration');
        ////renvoi les cockies to the client



    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});


router.post('/login', async (req, res) => {
    const { email, password } = req.body; 
    try {
        // Check if userexists
        const existingUser = await User.findOne({ $or: [{ email }] });
        if (!existingUser) {
            return res.status(400).json({ message: 'Userdosent exist' });
        }
        const match = await bcrypt.compare(password, existingUser.password);
        if (!match) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }   

        res.status(201).json({ message: 'User logged successfully' });
        
        const accessToken = jwt.sign(
            { userId: existingUser._id, roles: existingUser.roles },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );
        const refeshToken = jwt.sign(
            { userId: existingUser._id },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: '7d' }
        );

        /// envois des cokies au frontend:
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 15 * 60 * 1000 // 15 minutes
        });
        res.cookie('refreshToken', refeshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        console.log('success registration');
        ////renvoi les cockies to the client



    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;    