// WILL NEVER HAVE ANYTHING RELATING TO HTTP CALLS OR RESPONSES

import Grade from "../models/Grade.js";

async function getGradeService(){
    return await Grade.findAll();
}

async function createGradeService(data){
    if(!data.assignment_id || !data.student_user_id || !data.teacher_user_id || !data.course_id || data.score == null){
        throw new Error("Must have assignment_id, student_user_id, teacher_user_id, course_id, and score");
    }
    return await Grade.create(data);
}

async function toggleGradeByIdService(id){
    const grade = await Grade.findByPk(id);
    if (!grade) return null;
    grade.active = !grade.active;
    return grade.save();}

async function deleteGradeByIdService(id){
    const grade = await Grade.findByPk(id);
    if (!grade) return null;
    return grade.destroy();}

async function getGradeByIdService(id){
    return await Grade.findByPk(id);

}

export {
    getGradeService,
    createGradeService,
    deleteGradeByIdService,
    toggleGradeByIdService,
    getGradeByIdService
};
