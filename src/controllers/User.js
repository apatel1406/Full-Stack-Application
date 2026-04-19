import {
    getUserService,
    createUserService,
    updateUserByIdService,
    deleteUserByIdService,
    toggleUserByIdService,
    getUserByIdService
} from "../services/User.service.js";

export async function listUsers(req, res){
    const users = await getUserService();
    res.json({count: users.length, users});
}

export async function createUser(req, res){
    try{
        const {user_id, user_first_name, user_last_name, user_email, user_password, role_id} = req.body;
        const user = await createUserService({user_id, user_first_name, user_last_name, user_email, user_password, role_id});
        res.status(201).json({message:"Created", user});
    } catch(err){
        res.status(400).json({error:err.message});
    }
}

export async function updateUser(req, res){
    try{
        const id = Number(req.params.id);
        const {user_first_name, user_last_name, user_email, user_password, role_id} = req.body;
        const user = await updateUserByIdService(id, {user_first_name, user_last_name, user_email, user_password, role_id});
        if(!user){
            return res.status(404).json({error: "User not found"});
        }
        res.json({message:"Updated", user});
    } catch(err){
        res.status(400).json({error:err.message});
    }
}

export async function removeUser(req, res){
    const id = Number(req.params.id);
    const user = await deleteUserByIdService(id);
    if(!user){
        return res.status(400).json({error: "User not found"});
    }
    res.json({message:"Deleted Successfully"});
}

export async function toggleUser(req, res){
    const id = Number(req.params.id);
    const user = await toggleUserByIdService(id);
    if(!user){
        return res.status(400).json({error : "User not found"});
    }
    res.json({message:"Toggled", user});
}

export async function getUserById(req, res){
    const id = Number(req.params.id);
    const user = await getUserByIdService(id);
    if(!user){
        return res.status(400).json({error : "User not found"});
    }
    res.json({message:"User found", user});
}