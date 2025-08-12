import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    authentication: {
        password: {
            type: String,
            required: true,
            select: false
        },
        salt: {
            type: String,
            required: true,
            select: false
        },
        sessionToken: {
            type: String,
            default: null,
            select: false
        }
    }
});
const UserModel = mongoose.model('User', userSchema);
export default UserModel;
//# sourceMappingURL=user.js.map