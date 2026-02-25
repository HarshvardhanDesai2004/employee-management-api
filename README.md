#  Employee Management System API

A  backend REST API built using:

* Node.js
* Express.js
* Sequelize ORM
* MySQL

This project demonstrates relational database design, business rule handling and bulk operations.

----

#  Project Overview

The system manages:

- Employees
- Departments
- Reporting Managers (Self-referencing relationship)

It enforces referential integrity and supports relational queries with joins.

---

#  Tech Stack

| Layer       | Technology Used |
|-------------|-----------------|
| Runtime     | Node.js         |
| Framework   | Express.js      |
| ORM         | Sequelize       |
| Database    | MySQL           |
| Environment | dotenv          |

---


#  Features Implemented

##  Core Features

* CRUD operations for Departments
* CRUD operations for Employees
* Self-referencing Manager relationship
* Foreign key constraints
* Business rule enforcement
* Global request–response logging middleware



##  Advanced Features

### 🔹 Bulk Insert (Employees)

```
POST /api/employees/bulk
```

Insert multiple employees in one request using `bulkCreate()`.

---

### 🔹 Get Employees by Manager

```
GET /api/employees/?manager_id
```

Returns all employees managed by a specific manager.

---

### 🔹 Get Employees by Department

```
GET /api/employees/?department_id
```

Returns all employees under a department.

---

#  Project Architecture

```
employee-management/
│
├── src/
│   ├── config/
│   │     └── database.js
│   │
│   ├── models/
│   │     ├── employee.model.js
│   │     └── department.model.js
│   │
│   ├── controllers/
│   │     ├── employee.controller.js
│   │     └── department.controller.js
│   │
│   ├── routes/
│   │     ├── employee.routes.js
│   │     └── department.routes.js
│   │
│   ├── middleware/
│   │     └── logger.middleware.js
│   │
│   └── app.js
│
├── server.js
├── package.json
├── package-lock.json
└── .env


---

#  Architecture Explanation

* Routes → Define API endpoints
* Controllers → Handle request & response
* Models → Sequelize ORM models
* Middleware → Logging

This layered architecture improves:

* Maintainability
* Scalability
* Testability
* Separation of concerns

---

#  Database Schema

## Departments Table

| Column     | Type     | Description |
| ---------- | -------- | ----------- |
| id         | INT      | Primary Key |
| name       | STRING   | Not Null    |

---

## Employees Table

| Column        | Type     | Description                  |
| ------------- | -------- | ---------------------------- |
| id            | INT      | Primary Key                  |
| first_name    | STRING   | Not Null                     |
| last_name     | STRING   | Not Null                     |
| email         | STRING   | Unique                       |
| department_id | INT      | Foreign Key → Departments    |
| manager_id    | INT      | Self Foreign Key → Employees |
| created_at    | DATETIME | Auto                         |
| updated_at    | DATETIME | Auto                         |

---

#  Relationships

* One Department → Many Employees
* One Employee → Can have one Manager
* One Manager → Can manage multiple Employees
* ON DELETE RESTRICT (Department)
* ON UPDATE CASCADE enabled

---

#  How To Run The Project

## 1️ Clone Repository

```
git clone <repo-link>
cd employee-management
```

---

## 2️ Install Dependencies

```
npm install
```

---

## 3️ Create .env File

```
PORT=5000
DB_NAME=employee_db
DB_USER=root
DB_PASSWORD=PASSWORD
DB_HOST=localhost
DB_DIALECT=mysql
```

---

## 4️ Create Database

```
CREATE DATABASE employee_db;
```

---

## 5️ Start Server

Development:

```
npm run dev
```

Production:

```
npm start
```

Server runs on:

```
http://localhost:5000
```

---

#  API Base URL

```
http://localhost:5000/api
```

---

#  Complete Endpoints Overview

## Departments

| Method | Endpoint                   | Description                        |
| ------ | -------------------------- | ---------------------------------- |
| POST   | /departments               | Create department                  |
| POST   | /departments/bulk          | Bulk create departments            |
| GET    | /departments               | Get all departments                |
| DELETE | /departments/:id           | Delete department                  |


---

## Employees

| Method | Endpoint                  | Description                              |
| ------ | ------------------------- | ---------------------------------------- |
| POST   | /employees                | Create employee                          |
| POST   | /employees/bulk           | Bulk create employees                    |
| GET    | /employees                | Get all Employees                        |
| GET    | /employees/:id            | Get employee by ID                       |
| GET    | /employees/?manager_id    | Get employees by manager                 |
| GET    | /employees/?department_id | Get employees by department              |
| PUT    | /employees/:id            | Update employee                          |
| DELETE | /employees/:id            | Delete employee                          |


---

#  Logging Middleware

Logs:

* HTTP Method
* Endpoint
* Status Code
* Response Time

Example:

```
GET /api/employees 200 - 12ms
```

---

---

#  API Testing

All API endpoints have been thoroughly tested using Postman.

##  Testing Coverage

- Create Department
- Bulk Create Departments
- Get All Departments
- Delete Department (with restriction validation)

- Create Employee
- Bulk Create Employees
- Get Employee by ID
- Get All Employees
- Get Employees by Manager
- Get Employees by Department
- Update Employee
- Delete Employee
- Business rule validation (Manager deletion handling)

##  Test Scenarios Covered

- Valid data insertion
- Duplicate email validation
- Foreign key constraint validation
- Department deletion restriction
- Manager deletion logic
- Bulk insert validation
- Invalid ID handling
- Empty result handling
- Error response structure verification

All endpoints return proper HTTP status codes:

| Status Code | Meaning |
|------------ |---------|
| 200 | Success         |
| 201 | Created         |
| 400 | Bad Request     |
| 404 | Not Found       |
| 500 | Internal Server Error |

---



# Outcomes

This project demonstrates:

* REST API design
* Sequelize ORM usage
* Relational database modeling
* Foreign key constraints
* Self-referencing relationships
* Bulk operations
* Clean architecture
* Middleware usage
* Business rule implementation

---

# Author

Harshvardhan Desai
Backend Development Project

---



























