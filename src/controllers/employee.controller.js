const Employee = require('../models/employee.model');
const Department = require('../models/department.model');
const  sequelize  = require('../config/database');

/**
 * Create new employee
 */
exports.createEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email, department_id, manager_id } = req.body;

    if (!first_name || !last_name || !email || !department_id) {
      return res.status(400).json({
        message: "Required fields are missing"
      });
    }

    // Check if department exists
    const department = await Department.findByPk(department_id);
    if (!department) {
      return res.status(400).json({
        message: "Invalid department_id"
      });
    }

    //Check if manager exists (only if provided)
    if (manager_id) {
      const manager = await Employee.findByPk(manager_id);
      if (!manager) {
        return res.status(400).json({
          message: "Invalid manager_id"
        });
      }
    }

    const employee = await Employee.create({
      first_name,
      last_name,
      email,
      department_id,
      manager_id
    });

    return res.status(201).json({
      message: "Employee created successfully",
      data: employee
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * Bulk Insert Employees
 */
exports.bulkInsertEmployees = async (req, res) => {
  try {
    const employees = req.body;

    if (!Array.isArray(employees) || employees.length === 0) {
      return res.status(400).json({
        message: "Request body must be a non-empty array of employees"
      });
    }

    for (let emp of employees) {
      if (!emp.first_name || !emp.last_name || !emp.email || !emp.department_id) {
        return res.status(400).json({
          message: "Each employee must have first_name, last_name, email, and department_id"
        });
      }
    }

    const createdEmployees = await Employee.bulkCreate(employees);

    return res.status(201).json({
      message: "Employees inserted successfully",
      count: createdEmployees.length,
      data: createdEmployees
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


/**
 * Get all employees with department and manager details
 */
exports.getEmployees = async (req, res) => {
  try {
    const { manager_id, department_id } = req.query;  // This block handles optional query filters 
                                                      
    let whereCondition = {};                          // to fetch employees under a specific manager or department. 

    if (manager_id) {                                 
      whereCondition.manager_id = manager_id;
    }

    if (department_id) {
      whereCondition.department_id = department_id;
    }


    const employees = await Employee.findAll({         // along with Get all employees with department and manager details(using joins)
        where: whereCondition, 
      include: [
        {
          model: Department,
          attributes: ['name']
        },
        {
          model: Employee,
          as: 'manager',
          attributes: ['first_name', 'last_name']
        }
      ]
    });

    return res.status(200).json({
      count: employees.length,
      data: employees
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



/**
 * Get single employee by ID
 */
exports.getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByPk(id, {
      include: [
        {
          model: Department,
          attributes: ['name']
        },
        {
          model: Employee,
          as: 'manager',
          attributes: ['first_name', 'last_name']
        }
      ]
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    return res.status(200).json({
      data: employee
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};




/**
 * Update employee
 */
exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByPk(id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }


   // Only allow specific fields to be updated
    const allowedFields = [
      'first_name',
      'last_name',
      'email',
      'department_id',
      'manager_id'
    ];

    const updates = {};

    for (let key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }
     // Prevent update if no valid fields are provided
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
      message: "No valid fields provided for update"
     });
    }

    await employee.update(updates);

    return res.status(200).json({
      message: "Employee updated successfully",
      data: employee
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};




/**
 * Delete employee
 * If employee is a manager, set subordinates manager_id = NULL
 */
exports.deleteEmployee = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { id } = req.params;

    const employee = await Employee.findByPk(id, { transaction });

    if (!employee) {
      await transaction.rollback();
      return res.status(404).json({ message: "Employee not found" });
    }

    // Step 1: Set subordinates' manager_id to NULL
    await Employee.update(
      { manager_id: null },
      { where: { manager_id: id }, transaction }
    );

    // Step 2: Delete employee
    await employee.destroy({ transaction });

    await transaction.commit();

    return res.status(200).json({
      message: "Employee deleted successfully"
    });

  } catch (error) {
    await transaction.rollback();      //Rollback transaction if any error occurs
    return res.status(500).json({ message: error.message });
  }
};

