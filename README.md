📌 Employee Management System (EMS)
📖 Project Overview

The Employee Management System (EMS) is a full-stack web application that provides admin authentication and a complete CRUD system for managing employees.
The admin can:

  🔑 Login securely (authentication system).
  
  ➕ Add employees.
  
  ✏️ Update employee details.
  
  ❌ Remove employees.
  
  👀 View all employees.
  
  🔍 Search employees by name, email, department, or mobile number.
  
  📊 Sort employees by name, age, salary, and department.

This project demonstrates React (frontend) + Spring Boot (backend APIs) + MySQL (database) integration in a real-world application.

    
  ![1](https://github.com/user-attachments/assets/4dba7aa5-2ba5-45ea-98a7-9918c5620a9a)


![2](https://github.com/user-attachments/assets/d8349d52-5909-46bf-9d1d-598327c3421e)


  
![3](https://github.com/user-attachments/assets/032ee1a9-c1bf-4ad4-93a4-ee82e56c2698)




🚀 Tech Stack

Frontend: React, HTML, CSS, JavaScript

Backend: Java, Spring Boot, Spring Data JPA, REST APIs

Database: MySQL

Tools & Others: Axios, Maven, GitHub

⚙️ Features

  ✅ Admin login authentication
  ✅ Add, update, delete, view employees
  ✅ Search employees (by name, email, department, mobile)
  ✅ Sort employees (by name, age, salary, department)
  ✅ Fully responsive frontend with React
  ✅ RESTful backend APIs with Spring Boot
  ✅ MySQL database integration


🗂️ Project Structure
Employee-Management-System/
   ├── frontend/   # React project (UI)
   ├── backend/    # Spring Boot project (APIs)
   └── database/   # SQL scripts (optional)


▶️ How to Run the Project
1️⃣ Backend (Spring Boot)

Navigate to the backend folder:

cd backend


Configure application.properties with your MySQL details:

spring.datasource.url=jdbc:mysql://localhost:3306/ems
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update


Run the application:

mvn spring-boot:run


👉 The backend will start at: http://localhost:8080

2️⃣ Frontend (React)

Navigate to the frontend folder:

cd frontend


Install dependencies:

npm install


Start the React app:

npm start


👉 The frontend will start at: http://localhost:3000




