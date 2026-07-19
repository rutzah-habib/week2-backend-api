# Week 2 - Backend API Development

## Project Overview

This project is a simple REST API built using Node.js and Express.js as part of the DecodeLabs Full Stack Development Internship.

The API performs basic CRUD (Create, Read, Update, Delete) operations and validates user input before processing requests.

---

## Technologies Used

- Node.js
- Express.js
- Postman

---

## Features

- Get all users
- Add a new user
- Update an existing user
- Delete a user
- Required field validation
- Email format validation
- Duplicate email validation
- JSON request and response handling

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | Get all users |
| POST | /users | Add a new user |
| PUT | /users/:id | Update a user |
| DELETE | /users/:id | Delete a user |

---

## How to Run

1. Install Node.js
2. Install project dependencies

```
npm install
```

3. Start the server

```
node server.js
```

4. Open Postman

5. Test the API using

```
http://localhost:3000
```

---

## Project Status

✅ Completed