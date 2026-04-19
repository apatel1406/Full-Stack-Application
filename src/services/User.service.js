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
    toggleUserByIdService,
    deleteUserByIdService,
    getUserByIdService
};