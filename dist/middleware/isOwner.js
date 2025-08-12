import { getUserById } from '../controllers/userController.js';
export const isOwner = async (req, res, next) => {
    const { id } = req.params;
    const userId = req.user?.id; // Assuming req.user is populated by isAuthenticated middleware
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    if (!id) {
        return res.status(400).json({ message: 'Bad Request: Missing user ID' });
    }
    try {
        const user = await getUserById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (user.id !== userId) {
            return res.status(403).json({ message: 'Forbidden: You do not own this resource' });
        }
        next();
        return;
    }
    catch (error) {
        res.status(500).json({ message: 'Error verifying ownership', error });
        return;
    }
};
//# sourceMappingURL=isOwner.js.map