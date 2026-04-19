// WILL NEVER HAVE ANYTHING RELATING TO HTTP CALLS OR RESPONSES

import Student from "../models/Student.js";

async function getStudentService(){
    return await Student.findAll();
}

async function createStudentService(data){
    if(!data || !data.user_id){
        throw new Error("Invalid Student data");
    }
    if (!data.student_first_name || !data.student_last_name || !data.grade_level) {
        throw new Error("Must have First Name, Last Name and Grade Level");
    }
    return await Student.create(data);
}

async function toggleStudentByIdService(id){
    const student = await Student.findByPk(id);
    if (!student) return null;
    student.active = !student.active;
    return student.save();
}

async function deleteStudentByIdService(id){
    const student = await Student.findByPk(id);
    if (!student) return null;
    return student.destroy();
}
async function getStudentByIdService(id){
    return await Student.findByPk(id);
}
export {
    getStudentService,
    createStudentService,
    deleteStudentByIdService,
    toggleStudentByIdService,
    getStudentByIdService
};

