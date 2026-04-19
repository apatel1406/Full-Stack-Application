import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";  
import Teacher from "./Teacher.js";

const Course  = sequelize.define(
    "Course",
    {
        course_id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            unique: true
        },
        course_name:{
            type: DataTypes.STRING(255),
            allowNull:false
        },
        primary_teacher_user_id:{
            type: DataTypes.INTEGER,
            allowNull:false,
            references: {model: Teacher, key: "user_id"}
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
    },
    {
        tableName: "Course",
        timestamps: true,
        indexes: [{unique:true, fields:["course_id"]}]
    }
);

export default Course;