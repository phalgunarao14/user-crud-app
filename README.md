# User Registration CRUD Application

## 📌 Overview

This is a full-stack User Registration application built using:

* Frontend: Vue.js
* Backend: Spring Boot
* Database: MySQL
The application allows users to perform complete CRUD (Create, Read, Update, Delete) operations
## ⚠️ Note

The original assignment required MongoDB, but due to local setup issues and time constraints, MySQL has been used instead.
All functionalities remain the same and fully meet the assignment requirements.
---
## 🚀 Features
* User Registration Form
* Form Validations:
  * Required fields
  * Email format validation
* CRUD Operations:

  * Create user
  * View users
  * Update user details
  * Delete user
* Proper error handling
* REST API integration
* Clean UI with basic styling

---

## 🛠️ Tech Stack

### Frontend

* Vue.js
* Axios
* HTML, CSS

### Backend

* Java
* Spring Boot
* Spring Data JPA

### Database

* MySQL

---

## 📂 Project Structure

### Backend

```
backend/
 ├── controller/
 ├── service/
 ├── repository/
 ├── model/
 └── exception/
```

### Frontend

```
frontend/
 ├── components/
 ├── views/
 └── services/
```

---

## 🔗 API Endpoints

| Method | Endpoint    | Description   |
| ------ | ----------- | ------------- |
| POST   | /save/     | Create user   |
| GET    |/getAllUsers | Get all users |
| PUT    | /updateUser/{id} | Update user   |
| DELETE | /delete/{id} | Delete user   |

---
## ⚙️ Setup Instructions

### Backend

1. Navigate to backend folder:
```
cd UserCrudAssignment
```

2. Configure MySQL in `application.properties`:

```
spring.datasource.url=jdbc:mysql://localhost:3306/usercrudsssn_db?useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.generate-ddl=true
server.port=8085
```

3. Run the Spring Boot application

---

### Frontend

1. Navigate to frontend folder:

```
cd userassigment
```

2. Install dependencies:

```
npm install
```

3. Run the app:

```
npm run serve
```

## ✅ Assignment Requirements Covered

* ✔ Registration form with validations
* ✔ CRUD operations
* ✔ REST APIs with proper HTTP methods
* ✔ Error handling and response codes
* ✔ Clean architecture

---

## 👨‍💻 Author

Phalguna Rao
