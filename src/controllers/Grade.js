import {getGradeService, createGradeService, deleteGradeByIdService, toggleGradeByIdService, getGradeByIdService} from "../services/Grade.service.js";

export async function listGrades(req, res){
    const grades = await getGradeService();
    res.json({count: grades.length, grades});
}


export async function createGrades(req, res){
    try{
        const {grade_id, assignment_id, course_id, student_user_id, teacher_user_id, score} = req.body;
        const grade = await createGradeService({grade_id, student_user_id, course_id, assignment_id, teacher_user_id, score});
        res.status(201).json({message:"Created", grade});
    } catch(err){
        res.status(400).json({error:err.message});
    } 
}


export async function removeGrade(req, res){
    const id = Number(req.params.id);
    const grade = await deleteGradeByIdService(id);

    if(!grade){
        return res.status(400).json({error: "Grade not found"})
    }

    res.json({message:"Deleted Successfully"})
}

export async function toggleGrade(req, res){
    const id = Number(req.params.id);
    const grade = await toggleGradeByIdService(id);

    if(!grade){
        return res.status(400).json({error : "Grade not found"});
    }
    res.json({message:"Toggled", grade});

}

export async function getGradeById(req, res){
    const id = Number(req.params.id);
    const grade = await getGradeByIdService(id);

    if(!grade){
        return res.status(400).json({error : "Grade not found"});
    }
    res.json({message:"Grade found", grade});
}