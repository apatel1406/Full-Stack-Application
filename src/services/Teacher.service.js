
import Teacher from "../models/Teacher.js";

async function getTeacherService() {
    return await Teacher.findAll();
}

async function createTeacherService(data) {
    if (!data || !data.user_id) {
        throw new Error("Invalid Teacher data");
    }
    if (!data.teacher_last_name) {
        throw new Error("Must have last name");
    }

    return await Teacher.create(data);
}

async function toggleTeacherByIdService(id) {
    const teacher = await Teacher.findByPk(id);
    if (!teacher) return null;

    // Assuming Teacher model has an 'active' boolean column
    teacher.active = !teacher.active;
    return await teacher.save();
}

async function deleteTeacherByIdService(id) {
    const teacher = await Teacher.findByPk(id);
    if (!teacher) return null;

    return await teacher.destroy();
}

async function getTeacherByIdService(id) {
    return await Teacher.findByPk(id);
}

export {
    getTeacherService,
    createTeacherService,
    toggleTeacherByIdService,
    deleteTeacherByIdService,
    getTeacherByIdService
};
