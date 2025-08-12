import express from 'express';
import { getUserByEmail, createUser } from './userController.js';
import { random, authenticate } from '../util/auth.js';
;
;
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await getUserByEmail(email);
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        if (!user.authentication) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const isValid = authenticate(user.authentication.salt, password) === user.authentication.password;
        if (!isValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const salt = random();
        user.authentication.sessionToken = authenticate(salt, user._id.toString());
        await user.save();
        res.cookie('sessionToken', user.authentication.sessionToken, { httpOnly: true });
        return res.status(200).json({ message: 'Login successful' });
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email, and password are required' });
        }
        const existingUser = await getUserByEmail(email);
        if (existingUser) {
            return res.status(409).json({ message: 'User with this email already exists' });
        }
        const salt = random();
        const auth = {
            salt: salt,
            password: authenticate(salt, password)
        };
        const newUser = {
            username: username,
            email: email,
            authentication: auth
        };
        await createUser(newUser);
        return res.status(201).json({ message: 'User created successfully' }).end();
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
//# sourceMappingURL=authController.js.map