// WILL NEVER HAVE ANYTHING RELATING TO HTTP CALLS OR RESPONSES

import Course from "../models/Course.js";

async function getCourseService(){
    return await Course.findAll();
}

async function createCourseService(data){
    if(!data || !data.primary_teacher_user_id){
        throw new Error("Invalid Teacher data");
    }
    if (!data.course_name) {
        throw new Error("Must have course name");
    }
    return await Course.create(data);
}

async function toggleCourseByIdService(id){
    const course = await Course.findByPk(id);
    if (!course) return null;
    course.active = !course.active;
    return course.save();
}

async function deleteCourseByIdService(id){
    const course = await Course.findByPk(id);
    if (!course) return null;
    return course.destroy();
}
async function getCourseByIdService(id){
    return await Course.findByPk(id);
}

export {
    getCourseService,
    createCourseService,
    toggleCourseByIdService,
    deleteCourseByIdService,
    getCourseByIdService
}

