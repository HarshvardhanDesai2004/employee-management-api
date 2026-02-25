const express = require('express');
const sequelize = require('./config/database');       //ORM(sequelize)
const logger = require('./middleware/logger.middleware');  //middleware

const departmentRoutes = require('./routes/department.routes');  //Routes
const employeeRoutes = require('./routes/employee.routes');



const Department = require('./models/department.model'); //Models
const Employee = require('./models/employee.model');

const app = express();

app.use(express.json());

// Logging middleware
app.use(logger);


// Test route
app.get('/', (req, res) => {
  res.send('Employee Management API Running');
});

// Use routes
app.use('/api/departments', departmentRoutes);
app.use('/api/employees', employeeRoutes);



// Test DB connection
sequelize.authenticate()
  .then(() => console.log('Database connected successfully'))
  .catch(err => console.error('Database connection failed:', err));

// Sync tables
sequelize.sync({ force: true })
  .then(() => {console.log("Database synced successfully");})
  .catch(err => {console.error("Sync failed:", err);});


module.exports = app;





  









