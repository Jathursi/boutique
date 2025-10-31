import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';

const Login = sequelize.define('Login', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    full_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'user' // Set default value to 'user'
    },
}, {
    tableName: 'login',
    timestamps: false
});

export default Login;