const express = require('express');
const router = express.Router();

const employeeController = require('../controllers/employee.controller');

// POST /api/employees -> Create a new employee
router.post('/', employeeController.createEmployee);

// Bulk insert employees -> Insert multiple employees in a single request
router.post('/bulk-insert', employeeController.bulkInsertEmployees);


// GET /api/employees -> Fetch all employees
router.get('/', employeeController.getEmployees);   // Supports optional query filters:
                                                    // ?manager_id="1"        -> Filter employees by manager
                                                    // ?department_id="2"    -> Filter employees by department

// GET /api/employees/:id -> Fetch a single employee by ID
router.get('/:id', employeeController.getEmployeeById);


// PUT /api/employees/:id -> Update an employee by ID
router.put('/:id', employeeController.updateEmployee);


// DELETE /api/employees/:id -> Delete an employee by ID
router.delete('/:id', employeeController.deleteEmployee);


module.exports = router;



