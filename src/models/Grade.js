import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";  
import Assignment from "./Assignment.js";
import Student from "./Student.js";
import Teacher from "./Teacher.js";
import Course from "./Course.js";

const Grade  = sequelize.define(
    "Grade",
    {
        grade_id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            unique: true
        },
        assignment_id:{
            type: DataTypes.INTEGER,
            allowNull:false,
            references: {model: Assignment, key: "assignment_id"}

        },
        course_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: Course, key: "course_id" }
        },
        student_user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: Student, key: "user_id" }
        },
        teacher_user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: Teacher, key: "user_id" }
        },
        score:{
            type: DataTypes.INTEGER,
            allowNull:false,
            validate: {
                min: 0,
                max: 100
            }
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
    },
    {
        tableName: "Grade",
        timestamps: false,
        indexes: [{unique:true, fields:["grade_id", "student_user_id"]}]
    }
);

export default Grade;