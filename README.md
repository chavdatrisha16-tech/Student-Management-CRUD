# Student Management CRUD Application

A beginner-friendly CRUD (Create, Read, Update, Delete) web application built with **Node.js, Express.js, MongoDB, Mongoose and EJS**.

## Features
- Create a student record
- View all student records
- Update an existing student record
- Delete a student record
- MongoDB database storage
- Responsive interface and basic form validation

## Requirements
- Node.js (LTS)
- npm
- MongoDB Atlas account or local MongoDB installation

## Run locally
1. Extract the project folder and open it in VS Code.
2. Open a terminal in the project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to a new file named `.env`.
5. Add your MongoDB connection string to `MONGODB_URI` in `.env`.
6. Start the application:
   ```bash
   npm start
   ```
7. Open `http://localhost:3000` in your browser.

## MongoDB Atlas setup
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. In Network Access, allow your current IP address.
4. Select Connect → Drivers and copy the connection string.
5. Replace the username, password and cluster details in `.env`.
6. Keep `.env` private. Do not upload it to GitHub.

## CRUD operations
| Operation | Method | Route |
|---|---|---|
| Create | POST | `/students` |
| Read | GET | `/` |
| Update | POST | `/students/:id/update` |
| Delete | POST | `/students/:id/delete` |

## Project structure
```text
student-crud-node-express-mongodb/
├── models/
│   └── Student.js
├── public/
│   └── style.css
├── views/
│   ├── form.ejs
│   └── index.ejs
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Technologies used
- Node.js – JavaScript runtime
- Express.js – Web application framework
- MongoDB – NoSQL database
- Mongoose – MongoDB object data modelling
- EJS – Server-rendered HTML templates
- HTML and CSS – User interface

## Note
This project is a learning/demo application. Configure your own MongoDB connection before running it. Do not commit database credentials or your `.env` file.
