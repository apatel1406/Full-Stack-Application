import * as authService from "../services/Auth.service.js";

export async function register(req, res) {
    const result = await authService.register(req.body);
    if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
    }
    return res.status(201).json(result.data);
}

export async function login(req, res) {
    const result = await authService.login(req.body);
    if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
    }
    return res.status(200).json(result.data);
}

export async function forgotPassword(req, res, next){
    try{
        const result = await authService.forgotPassword(req.body);
        if(!result.ok) return res.status(result.status).json({error: result.error});
        return res.status(200).json(result.data)
    }catch(err){
        next(err);
    }
}


export async function resetPassword(req, res, next){
    try{
        const result = await authService.resetPassword(req.body);
        if(!result.ok) return res.status(result.status).json({error: result.error});
        return res.status(200).json(result.data)
    }
    catch(err){
        next(err);
    }
}