# Task 2: Employee Management CRUD Application

A full-stack Employee Management System allowing users to create, view, search, sort, update, and delete employee records with persistent MySQL storage.

- **GitHub Repository:https://github.com/Soniya1239/task2-employee-crud
- - Google drive link:https://drive.google.com/drive/folders/1D9Vz9iuTb4KW-2jmriPwTvLqbQ2oOvDe?usp=drive_link

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Backend:** Node.js, Express.js
- **Database:** MySQL

## Setup & Run Instructions
1. **Clone the Repository:**
   ```bash
   git clone https://github.com.git
   cd task2-employee-crud
   ```
2. **Database Setup:**
   - Open MySQL or phpMyAdmin (`http://localhost/phpmyadmin`).
   - Import or execute the SQL queries in `schema.sql` to create the database and `employees` table.
3. **Environment Configuration:**
   - Create a `.env` file in the root directory and add your local database credentials:
     ```env
     PORT=5000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_NAME=employee_db
     ```
4. **Install Dependencies & Start Server:**
   ```bash
   npm install
   node server.js
   ```
5. **Access the App:**
   - Open `http://localhost:5000` in your browser (or open `index.html` via Live Server).

## API Endpoints
- `GET /api/employees` — Fetch all employees
- `POST /api/employees` — Create a new employee record
- `PUT /api/employees/:id` — Update an existing employee record
- `DELETE /api/employees/:id` — Delete an employee record

