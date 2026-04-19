import {getStudentService, createStudentService, deleteStudentByIdService, toggleStudentByIdService, getStudentByIdService} from "../services/Student.service.js";

export async function listStudent(req, res){
    try {
        const students = await getStudentService();
        res.json({count: students.length, students});
    } catch(err) {
        console.error(err); // This will print the real error in your VSCode terminal
        res.status(500).json({error: "Internal Server Error"});
    }
}

export async function createStudent(req, res){
    try{
        const {user_id, student_first_name, student_last_name, grade_level, primary_teacher_user_id} = req.body;
        const student = await createStudentService({user_id, student_first_name, student_last_name, grade_level, primary_teacher_user_id});
        res.status(201).json({message:"Created", student});
    } catch(err){
        console.error(err)
        res.status(400).json({error:err.message});
    } 
}

export async function toggleStudent(req, res){
    const id = Number(req.params.id);
    const student = await toggleStudentByIdService(id);

    if(!student){
        return res.status(400).json({error : "Student not found"});
    }
    res.json({message:"Toggled", student});

}

export async function removeStudent(req, res){
    const id = Number(req.params.id);
    const student = await deleteStudentByIdService(id);

    if(!student){
        return res.status(400).json({error: "Student not found"})
    }

    res.json({message:"Deleted Successfully"})
}

export async function getStudentById(req, res){
    const id = Number(req.params.id);
    const student = await getStudentByIdService(id);

    if(!student){
        return res.status(400).json({error : "Student not found"});
    }
    res.json({message:"Student found", student});
}