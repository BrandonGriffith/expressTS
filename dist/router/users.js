import express from 'express';
import { getUsers, deleteUserById, updateUserById } from '../controllers/userController.js';
import { isAuthenticated } from '../middleware/isAuthenticated.js';
import { isOwner } from '../middleware/isOwner.js';
const router = express.Router();
router.get('/users', isAuthenticated, async (_req, res) => {
    const users = await getUsers();
    res.json(users);
});
router.delete('/users/:id', isAuthenticated, isOwner, async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: 'User ID is required' });
    }
    try {
        const deletedUser = await deleteUserById(id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json({ message: 'User deleted successfully' });
    }
    catch (error) {
        return res.status(500).json({ message: 'Error deleting user', error });
    }
});
router.put('/users/:id', isAuthenticated, isOwner, async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: 'User ID is required' });
    }
    const updateData = req.body;
    try {
        const updatedUser = await updateUserById(id, updateData);
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.json(updatedUser);
    }
    catch (error) {
        return res.status(500).json({ message: 'Error updating user', error });
    }
});
export default router;
//# sourceMappingURL=users.js.map