import {getTeacherService, createTeacherService, deleteTeacherByIdService, toggleTeacherByIdService, getTeacherByIdService} from "../services/Teacher.service.js";
export async function listTeachers(req, res){
    const teachers = await getTeacherService();
    res.json({count: teachers.length, teachers});
}

export async function createTeacher(req, res){
    try{
        const { user_id, teacher_last_name } = req.body;
        const teacher = await createTeacherService({ user_id, teacher_last_name });
        res.status(201).json({ message: "Created", teacher });
    } catch(err){
        res.status(400).json({ error: err.message });
    }
}


export async function removeTeacher(req, res){
    const id = Number(req.params.id);
    const teacher = await deleteTeacherByIdService(id);

    if(!teacher){
        return res.status(400).json({error: "Teacher not found"})
    }

    res.json({message:"Deleted Successfully"})
}

export async function toggleTeacher(req, res){
    const id = Number(req.params.id);
    const teacher = await toggleTeacherByIdService(id);

    if(!teacher){
        return res.status(400).json({error : "Teacher not found"});
    }
    res.json({message:"Toggled", teacher});

}

export async function getTeacherById(req, res){
    const id = Number(req.params.id);
    const teacher = await getTeacherByIdService(id);

    if(!teacher){
        return res.status(400).json({error : "Teacher not found"});
    }
    res.json({message:"Teacher found", teacher});
}