import { getUserBySessionToken } from '../controllers/userController.js';
export const isAuthenticated = async (req, res, next) => {
    try {
        const sessionToken = req.cookies['sessionToken'];
        if (!sessionToken) {
            return res.status(401).json({ message: 'Unauthorized: No session token provided' });
        }
        const user = await getUserBySessionToken(sessionToken);
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized: Invalid session token' });
        }
        // Attach user to the request object for further use
        req.user = user;
        next();
        return;
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
//# sourceMappingURL=isAuthenticated.js.map