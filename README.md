## Final Project Details 
### Client Description
- Organization:
    - School Academia
- What they do:
    - School Academia is a web-based service that stores student data and student grades, allowing parents and students to view grades and teachers to upload and manage grades.
- Who will use this?:
    - Administrators, Teachers, Parents, Students.
### Problem Statement
- What is currently inefficient, missing, or broken?
    - The school right now uses spreadsheets and physical paper to track grades, which can be confusing, and puts the parents at a disadvantage because they can not regularly view grades. It also makes it hard for students to track their overall grades and view grades for all assignments.
- Why a software solution is needed? 
    - A solution is needed because, currently, it is a painstaking task for teachers to manually write grades on paper and keep them in a secure spot, and if students or parents want to see grades, they would have to talk to the teachers every time. Student records are also a hassle to find when they’re in paper form.
- Who is affected by this problem? 
    - Administrators, Teachers, Parents, Students
### Proposed Solution
- This application will allow administrators to create, view, update, and delete records, which will be based on unique student IDs. Administrators will be able to search for any students. Teachers will be allowed to insert grades based on student IDs, so students will get their accurate grades and not someone else's. They will be able to update the “grade” record. 
### Users and Roles
- Administrators 
    - Will be allowed to create, view, update, and delete records/students. They will be able to do this for all student and teacher records based on IDs.
- Teachers 
    - Will be able to search up students in their classes, which will be linked to them by their IDs. Giving them the options to put in grades and view overall grades. Teachers will be able to view students just in their class.
- Students and Parents 
    - Will use the same login info to keep everything streamlined, but they won’t be able to do much besides view grades.

### Datamodel
- Was a little revised from lab 1 but basic structure is still the same
- Model/
    - User.js
    - Student.js
    - Teacher.js
    - Course.js
    - Assignment.js
    - Grade.js
    - index.js (For associations)

- User.js
    - user_id primary key
- Studnet.js
    - user_id primary key and foreign key
    - 1-1 with user
- Teacher.js
    - user_id primary key and foreign key
    - 1-1 with user
- Course.js
    - course_id primary key
    - teacher_user_id foreign key
    - 1-M (teacher teaches many courses)
- Assignment.js
    - assignment_id primary key
    - course_id foriegnket
    - 1-M (Course has many assignments)
- Grade.js
    - grade_id primary key
    - studet_user_id foreign key
    - teacher_user_id foreign key
    - assignment_id foreign key
    - 1-M (One student has many grades)

- Links 
    - `https://www.w3schools.com/nodejs/nodejs_mysql_join.asp`

### Service
- Handled validation logic for all required fields for creating records
- Put in relational operations which required an input since null was not an option.
- Based off of professors todo template

- Links 
    - `https://w3schools.tech/tutorial/nodejs/nodejs_restful_api`

### Controllers
- The controllers handle incoming request and send responses
- Based off of professors todo template
 
- Links
    `https://www.coreycleary.me/what-is-the-difference-between-controllers-and-services-in-node-rest-apis`

### Routes
- Updated Routes based on controllers

| Method | Endpoint               | Description                    |
|--------|-----------------------|--------------------------------|
| GET    | `/students`           | Get all students               |
| GET    | `/students/:id`       | Get student by ID              |
| POST   | `/students`           | Create a new student           |
| PATCH  | `/students/:id`       | Toggle a student's status      |
| DELETE | `/students/:id`       | Delete a student by ID         |


| Method | Endpoint               | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | `/teachers`           | Get all teachers                |
| GET    | `/teachers/:id`       | Get teacher by ID               |
| POST   | `/teachers`           | Create a new teacher            |
| DELETE | `/teachers/:id`       | Delete a teacher by ID          |


| Method | Endpoint               | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | `/courses`            | Get all courses                 |
| POST   | `/courses`            | Create a new course             |
| DELETE | `/courses/:id`        | Delete a course by ID           |


| Method | Endpoint               | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | `/assignments`        | Get all assignments             |
| POST   | `/assignments`        | Create a new assignment         |
| DELETE | `/assignments/:id`    | Delete an assignment by ID      |


| Method | Endpoint               | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | `/grades`             | Get all grades                  |
| POST   | `/grades`             | Create a new grade              |
| DELETE | `/grades/:id`         | Delete a grade by ID            |


| Method | Endpoint               | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | `/users`              | Get all users                   |
| GET    | `/users/:id`          | Get user by ID                  |
| POST   | `/users`              | Create a new user               |
| DELETE | `/users/:id`          | Delete a user by ID             |


- Links 
    `https://github.com/bibekrj/SP26_CS3800_Class_Demo/blob/main/src/routes/todo.routes.js`

### Env setup
PORT=3000 = Which port
NODE_ENV=devlopment 
DB_HOST=localhost = Database host 
DB_USER=root = Database username
DB_PASSWORD=admin = Database password
DB_NAME=school_db = Database name
DB_TYPE=mysql = Type of Database
