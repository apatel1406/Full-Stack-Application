import User from "../models/User.js";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

async function getUserService() {
    return await User.findAll();
}

async function createUserService(data){
    const { user_first_name, user_last_name, user_email, user_password, role_id } = data;
    if(!user_first_name || !user_last_name || !user_email || !user_password || !role_id){
        throw new Error("Must have all required fields");
    }
    const normalizedEmail = user_email.toLowerCase();
    const passwordHash = await bcrypt.hash(user_password, SALT_ROUNDS);
    return await User.create({user_first_name, user_last_name, user_email: normalizedEmail, user_password: passwordHash, role_id});
}

async function updateUserByIdService(id, data){
    const user = await User.findByPk(id);
    if (!user) return null;

    if (data.user_first_name !== undefined) user.user_first_name = data.user_first_name;
    if (data.user_last_name !== undefined) user.user_last_name = data.user_last_name;
    if (data.user_email !== undefined) user.user_email = data.user_email.toLowerCase();
    if (data.role_id !== undefined) user.role_id = data.role_id;

    // Only update password if explicitly provided and non-empty
    if (data.user_password && data.user_password.trim() !== "") {
        user.user_password = await bcrypt.hash(data.user_password, SALT_ROUNDS);
    }

    return await user.save();
}

async function toggleUserByIdService(id) {
    const user = await User.findByPk(id);
    if(!user) return null;
    user.active = !user.active;
    return await user.save();
}

async function deleteUserByIdService(id) {
    const user = await User.findByPk(id);
    if(!user) return null;
    return await user.destroy();
}

async function getUserByIdService(id) {
    return await User.findByPk(id);
}

export {
    getUserService,
    createUserService,
    updateUserByIdService,
    toggleUserByIdService,
    deleteUserByIdService,
    getUserByIdService
};