import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";  
import Course from "./Course.js";

const Assignment  = sequelize.define(
    "Assignment",
    {
        assignment_id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true,
            allowNull:false,
            unique: true
        },
        assignment_name:{
            type: DataTypes.STRING(255),
            allowNull:false
        },
        course_id:{
            type: DataTypes.INTEGER,
            allowNull:false,
            references: {model: Course, key: "course_id"}
        },
        due_date:{
            type: DataTypes.DATE,
            allowNull:false
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
    },
    {
        tableName: "Assignment",
        timestamps: true,
        indexes: [{unique:true, fields:["assignment_id"]}]
    }
);

export default Assignment;