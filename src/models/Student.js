import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";  
import User from "./User.js";
import Teacher from "./Teacher.js";

const Student = sequelize.define(
    "Student",
    {
        user_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            references: { model: User, key: "user_id" }
        },
        student_first_name:{
            type: DataTypes.STRING(255),
            allowNull:false
        },
        student_last_name:{
            type: DataTypes.STRING(255),
            allowNull:false
        },
        grade_level:{
            type: DataTypes.STRING(255),
            allowNull:false
        },
        primary_teacher_user_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: { model: Teacher, key: "user_id" }
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
    },
    {
        tableName: "Student",
        timestamps: true,
        indexes: [{unique:true, fields:["user_id"]}]
    }
);

export default Student;