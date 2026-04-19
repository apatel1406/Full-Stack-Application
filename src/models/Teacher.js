import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";  
import User from "./User.js";

const Teacher = sequelize.define(
    "Teacher",
    {
    user_id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        unique: true,
        references: { model: User, key: "user_id" },
    },
    teacher_last_name:{
        type: DataTypes.STRING(255),
        allowNull:false
    },
    active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
        },
    },
    {
        tableName: "Teacher",
        timestamps: true,
        indexes: [{unique:true, fields:["user_id"]}]
    }
);

export default Teacher;