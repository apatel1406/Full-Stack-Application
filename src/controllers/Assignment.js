import {
    getAssignmentService,
    createAssignmentService,
    updateAssignmentByIdService,
    deleteAssignmentByIdService,
    toggleAssignmentByIdService,
    getAssignmentByIdService
} from "../services/Assignment.service.js";

export async function listAssignments(req, res){
    const assignments = await getAssignmentService();
    res.json({count: assignments.length, assignments});
}

export async function createAssignments(req, res){
    try{
        const {assignment_id, course_id, assignment_name, due_date} = req.body;
        const assignment = await createAssignmentService({assignment_id, course_id, assignment_name, due_date});
        res.status(201).json({message:"Created", assignment});
    } catch(err){
        res.status(400).json({error:err.message});
    }
}

export async function updateAssignment(req, res){
    try{
        const id = Number(req.params.id);
        const {assignment_name, course_id, due_date} = req.body;
        const assignment = await updateAssignmentByIdService(id, {assignment_name, course_id, due_date});
        if(!assignment){
            return res.status(404).json({error: "Assignment not found"});
        }
        res.json({message:"Updated", assignment});
    } catch(err){
        res.status(400).json({error:err.message});
    }
}

export async function removeAssignment(req, res){
    const id = Number(req.params.id);
    const assignment = await deleteAssignmentByIdService(id);
    if(!assignment){
        return res.status(400).json({error: "Assignment not found"});
    }
    res.json({message:"Deleted Successfully"});
}

export async function toggleAssignment(req, res){
    const id = Number(req.params.id);
    const assignment = await toggleAssignmentByIdService(id);
    if(!assignment){
        return res.status(400).json({error : "Assignment not found"});
    }
    res.json({message:"Toggled", assignment});
}

export async function getAssignmentById(req, res){
    const id = Number(req.params.id);
    const assignment = await getAssignmentByIdService(id);
    if(!assignment){
        return res.status(400).json({error : "Assignment not found"});
    }
    res.json({message:"Assignment found", assignment});
}