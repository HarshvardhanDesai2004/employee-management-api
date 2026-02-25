const express = require('express');
const router = express.Router();

const departmentController = require('../controllers/department.controller');

// POST /api/departments -> Create a new department
router.post('/', departmentController.createDepartment);

// Bulk insert departments -> Insert multiple departments in a single request
router.post('/bulk-insert', departmentController.bulkInsertDepartments);


// GET /api/departments -> Get all departments
router.get('/', departmentController.getDepartments);


// DELETE /api/departments/:id -> Delete specific department by id
router.delete('/:id', departmentController.deleteDepartment);

module.exports = router;
