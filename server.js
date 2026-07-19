// ==========================
// Import Packages
// ==========================
const express = require("express");
// ==========================
// Create Express App
// ==========================
const app = express();
// ==========================
// Middleware
// ==========================
app.use(express.json());
const PORT = 3000;
// ==========================
// Store Users
// ==========================
const users = [];
// ==========================
// Routes
// ==========================
app.get("/",(req, res) => {
    res.send("Welcome to Week 2 Backend API!");
});
app.get("/users",(req, res)=>{
    res.json(users);
});
app.post("/users",(req, res) =>{
    const{ name, email } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!name || !email){
        return res.status(400).json({
            message: "Name and Email are required."
        });
    }

    if(!emailRegex.test(email)){
        return res.status(400).json({
            message: "Please enter a valid email address."

        });
    }
    const existingUser = users.find(user => user.email === email);
    if(existingUser){
        return res.status(409).json({
            message: "Email already exists."
        });
    }
    const user ={
        id: users.length + 1,
        name,
        email
    };
    users.push(user);
    res.status(201).json({
        message: "User added successfully",
        user
    });
});
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found."
        });
    }

    users.splice(userIndex, 1);

    res.json({
        message: "User deleted successfully."
    });
});
app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found."
        });
    }

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required."
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            message: "Please enter a valid email address."
        });
    }

    user.name = name;
    user.email = email;

    res.json({
        message: "User updated successfully.",
        user
    });
});
// ==========================
// Start Server
// ==========================
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});