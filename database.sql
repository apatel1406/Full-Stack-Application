CREATE DATABASE school_db;


USE school_db;

CREATE TABLE User (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_first_name VARCHAR(255),
    user_last_name VARCHAR(255),
    user_email VARCHAR(255) NOT NULL UNIQUE,
    user_password VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE Student (
    user_id INT PRIMARY KEY,
    student_first_name VARCHAR(255),
    student_last_name VARCHAR(255),
    grade_level VARCHAR(255),
    primary_teacher_user_id INT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (user_id) REFERENCES User(user_id) ON DELETE CASCADE
);

CREATE TABLE Teacher (
    user_id INT PRIMARY KEY,
    teacher_last_name VARCHAR(255),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (user_id) REFERENCES User(user_id) ON DELETE CASCADE
);

CREATE TABLE Course (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(255),
    primary_teacher_user_id INT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (primary_teacher_user_id) REFERENCES Teacher(user_id) ON DELETE SET NULL
);

CREATE TABLE Assignment (
    assignment_id INT AUTO_INCREMENT PRIMARY KEY,
    assignment_name VARCHAR(255),
    course_id INT,
    due_date DATE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (course_id) REFERENCES Course(course_id) ON DELETE CASCADE
);

CREATE TABLE Grade (
    grade_id INT AUTO_INCREMENT PRIMARY KEY,
    student_user_id INT,
    teacher_user_id INT,
    assignment_id INT,
    course_id INT,
    score INT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (student_user_id) REFERENCES Student(user_id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_user_id) REFERENCES Teacher(user_id) ON DELETE CASCADE,
    FOREIGN KEY (assignment_id) REFERENCES Assignment(assignment_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Course(course_id) ON DELETE CASCADE
);

INSERT INTO User (user_first_name, user_last_name, user_email, user_password, role_id)
VALUES 
('Alice', 'Johnson', 'alice.johnson@example.com', '$2b$10$W9SlOEFeBQQ5Gq/UcynBXOf63G4kmNmRj0UDIPQ1yi91iXt/lXjae', 1), 
('Bob', 'Smith', 'bob.smith@example.com', '$2b$10$W9SlOEFeBQQ5Gq/UcynBXOf63G4kmNmRj0UDIPQ1yi91iXt/lXjae', 2),         
('Carol', 'Davis', 'carol.davis@example.com', '$2b$10$W9SlOEFeBQQ5Gq/UcynBXOf63G4kmNmRj0UDIPQ1yi91iXt/lXjae', 1),      
('David', 'Lee', 'david.lee@example.com', '$2b$10$W9SlOEFeBQQ5Gq/UcynBXOf63G4kmNmRj0UDIPQ1yi91iXt/lXjae', 3);          

INSERT INTO Teacher (user_id, teacher_last_name)
VALUES 
(2, 'Smith'), 
(4, 'Lee'); 

INSERT INTO Student (user_id, student_first_name, student_last_name, grade_level, primary_teacher_user_id)
VALUES
(1, 'Alice', 'Johnson', '10th Grade', 2), 
(3, 'Carol', 'Davis', '11th Grade', 4);

INSERT INTO Course (course_name, primary_teacher_user_id)
VALUES
('Math 101', 2), 
('History 201', 4);

INSERT INTO Assignment (assignment_name, course_id, due_date)
VALUES
('Algebra Homework', 1, '2024-09-30'),
('World War II Essay', 2, '2024-10-15'),
('Geometry Homework', 1, '2024-10-05'),
('Civil Rights Movement Essay', 2, '2024-10-20'),
('Calculus Homework', 1, '2024-10-10'),
('Cold War Essay', 2, '2024-10-25');

INSERT INTO Grade (student_user_id, teacher_user_id, assignment_id, course_id, score)
VALUES
(1, 2, 1, 1, 85),
(3, 4, 2, 2, 92),
(1, 2, 3, 1, 88),
(3, 4, 4, 2, 95),
(1, 2, 5, 1, 90),
(3, 4, 6, 2, 93);
