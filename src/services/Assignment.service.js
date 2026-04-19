// WILL NEVER HAVE ANYTHING RELATING TO HTTP CALLS OR RESPONSES
 
import Assignment from "../models/Assignment.js";
 
async function getAssignmentService(){
    return await Assignment.findAll();
}
 
async function createAssignmentService(data){
    if(!data || !data.course_id){
        throw new Error("Invalid Course data");
    }
    if (!data.assignment_name || !data.due_date){
        throw new Error("Must have assignment name, and due date");
    }
    return await Assignment.create(data);
}
 
async function updateAssignmentByIdService(id, data){
    const assignment = await Assignment.findByPk(id);
    if (!assignment) return null;
    if (data.assignment_name !== undefined) assignment.assignment_name = data.assignment_name;
    if (data.course_id !== undefined) assignment.course_id = data.course_id;
    if (data.due_date !== undefined) assignment.due_date = data.due_date;
    return await assignment.save();
}
 
async function toggleAssignmentByIdService(id){
    const assignment = await Assignment.findByPk(id);
    if (!assignment) return null;
    assignment.active = !assignment.active;
    return assignment.save();
}
 
async function deleteAssignmentByIdService(id){
    const assignment = await Assignment.findByPk(id);
    if (!assignment) return null;
    return assignment.destroy();
}
 
async function getAssignmentByIdService(id){
    return await Assignment.findByPk(id);
}
 
export {
    getAssignmentService,
    createAssignmentService,
    updateAssignmentByIdService,
    deleteAssignmentByIdService,
    toggleAssignmentByIdService,
    getAssignmentByIdService
};
