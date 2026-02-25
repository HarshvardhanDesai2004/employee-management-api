const Department = require('../models/department.model');
const Employee = require('../models/employee.model');

/**
 * Create new department
 */
exports.createDepartment = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Department name is required" });
    }

    const department = await Department.create({ name });

    return res.status(201).json({
      message: "Department created successfully",
      data: department
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Bulk Insert Departments
 */
exports.bulkInsertDepartments = async (req, res) => {
  try {
    const departments = req.body;

    if (!Array.isArray(departments) || departments.length === 0) {
      return res.status(400).json({
        message: "Request body must be a non-empty array of departments"
      });
    }

    for (let dept of departments) {
      if (!dept.name) {
        return res.status(400).json({
          message: "Each department must have a name"
        });
      }
    }

    const createdDepartments = await Department.bulkCreate(departments);

    return res.status(201).json({
      message: "Departments inserted successfully",
      count: createdDepartments.length,
      data: createdDepartments
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};



/**
 * Get all departments
 */
exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll();

    return res.status(200).json({
      count: departments.length,
      data: departments
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Delete department (Blocked if employees exist)
 */
exports.deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    const department = await Department.findByPk(id);

    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    // Business Rule: Check if employees exist if employeeCount>0 then can't delete
    const employeeCount = await Employee.count({
  where: { department_id: id }
  });

 if (employeeCount > 0) {
  return res.status(400).json({
    message: "Cannot delete department. Employees are assigned to it."
  });
 }


    await department.destroy();

    return res.status(200).json({
      message: "Department deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
