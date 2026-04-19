import { DataTypes } from "sequelize";
import sequelize from "../db/sequelize.js";  

const User = sequelize.define(
    "User",
    {
        user_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
            unique: true
        },
        user_first_name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        user_last_name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        user_email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true
        },
        user_password: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        role_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
        passwordResetTokenHash:{
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        passwordResetExpiresAt:{
            type: DataTypes.DATE,
            allowNull: true
        }  
    },
    {
        tableName: "User",
        timestamps: true,
        indexes: [{ unique: true, fields: ["user_id"] }]
    }
);

export default User;