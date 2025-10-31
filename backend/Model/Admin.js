import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';
import bcrypt from 'bcrypt';

const Admin = sequelize.define('Admin', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  first_Name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  approval: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Pending',
  },
}, {
  tableName: 'admin',
  timestamps: true,
  hooks: {
    afterSync: async (options) => {
      const hashedPassword = await bcrypt.hash('jathu', 10); 
      await Admin.findOrCreate({
        where: { email: 'jathukirubajathu@gmail.com' },
        defaults: {
          first_Name: 'Jathu',
          email: 'jathukirubajathu@gmail.com',
          password: hashedPassword, 
          role: 'Superadmin',
          approval: 'Approved',
        },
      });
    },
  },
});

export default Admin;