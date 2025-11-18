-- Create database
CREATE DATABASE studentdb;

-- Optional sample data
USE studentdb;
CREATE TABLE IF NOT EXISTS students (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(150),
  course VARCHAR(150),
  year INT
);

INSERT INTO students (first_name, last_name, email, course, year) VALUES
('Krishna', 'Bhatia', 'krishna@example.com', 'Computer Science', 3),
('Aman', 'Sharma', 'aman@example.com', 'Information Technology', 2);
