import User from '../db/user.js';
;
;
export const getUsers = async () => {
    return await User.find();
};
export const getUserByEmail = async (email) => {
    return await User.findOne({ email }).select('+authentication.salt +authentication.password');
};
export const getUserBySessionToken = async (sessionToken) => {
    return await User.findOne({ 'authentication.sessionToken': sessionToken });
};
export const getUserById = async (id) => {
    return await User.findById(id);
};
export const createUser = async (data) => {
    const user = new User({
        username: data.username,
        email: data.email,
        authentication: data.authentication
    });
    await user.save();
    return user;
};
export const deleteUserById = async (id) => {
    return await User.findByIdAndDelete(id);
};
export const updateUserById = async (id, data) => {
    return await User.findByIdAndUpdate(id, data, { new: true });
};
//# sourceMappingURL=userController.js.map