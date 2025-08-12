import User from '../db/user.js';


interface Authentication {
  salt: string;
  password: string;
  sessionToken?: string;
};

interface User {
  username: string;
  email: string;
  authentication: Authentication;
};

export const getUsers = async () => {
  return await User.find();
};

export const getUserByEmail = async (email: string) => {
  return await User.findOne({ email }).select('+authentication.salt +authentication.password');
};

export const getUserBySessionToken = async (sessionToken: string) => {
  return await User.findOne({ 'authentication.sessionToken': sessionToken });
};

export const getUserById = async (id: string) => {
  return await User.findById(id);
};

export const createUser = async (data: User) => {
  const user = new User({
    username: data.username,
    email: data.email,
    authentication: data.authentication
  });
  await user.save();
  return user;
};

export const deleteUserById = async (id: string) => {
  return await User.findByIdAndDelete(id);
};

export const updateUserById = async (id: string, data: Partial<{ username: string; email: string; password: string }>) => {
  return await User.findByIdAndUpdate(id, data, { new: true });
};
