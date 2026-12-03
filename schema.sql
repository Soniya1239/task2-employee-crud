CREATE DATABASE IF NOT EXISTS staff_hub_db;
USE staff_hub_db;

CREATE TABLE IF NOT EXISTS staff_records (
  staff_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  dept_name VARCHAR(80) NOT NULL,
  job_title VARCHAR(100) NOT NULL,
  annual_salary DECIMAL(10, 2) NOT NULL,
  hired_date DATE NOT NULL
);

INSERT INTO staff_records (full_name, dept_name, job_title, annual_salary, hired_date) VALUES
('Kavya Nair', 'Product', 'Product Analyst', 820000.00, '2024-05-12'),
('Manish Tiwari', 'Operations', 'Operations Lead', 740000.00, '2023-08-20'),
('Nidhi Kulkarni', 'IT Support', 'Systems Administrator', 580000.00, '2025-02-01');