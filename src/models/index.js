import  sequelize  from "../db/sequelize.js";
import  User  from "./User.js";
import  Student  from "./Student.js"
import  Teacher  from "./Teacher.js"
import  Course  from "./Course.js"
import  Assignment  from "./Assignment.js"
import  Grade  from "./Grade.js"


User.hasOne(Student, { foreignKey: "user_id", onDelete: "CASCADE" });
Student.belongsTo(User, { foreignKey: "user_id" });

User.hasOne(Teacher, { foreignKey: "user_id", onDelete: "CASCADE" });
Teacher.belongsTo(User, { foreignKey: "user_id" });

Course.belongsTo(Teacher, { foreignKey: "primary_teacher_user_id" });
Teacher.hasMany(Course, { foreignKey: "primary_teacher_user_id" });

Course.hasMany(Assignment, { foreignKey: "course_id", onDelete: "CASCADE" });
Assignment.belongsTo(Course, { foreignKey: "course_id" });

Assignment.hasMany(Grade, { foreignKey: "assignment_id", onDelete: "CASCADE" });
Grade.belongsTo(Assignment, { foreignKey: "assignment_id" });

Student.hasMany(Grade, { foreignKey: "student_user_id", onDelete: "CASCADE" });
Grade.belongsTo(Student, { foreignKey: "student_user_id" });

Teacher.hasMany(Grade, { foreignKey: "teacher_user_id" });
Grade.belongsTo(Teacher, { foreignKey: "teacher_user_id" });

export async function initDB(){
    await sequelize.authenticate();
    await sequelize.sync();
}

export {sequelize, User, Student, Teacher, Course, Assignment, Grade};