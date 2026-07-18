const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // serve HTML files

// Load or create users.json
const usersFile = path.join(__dirname, "users.json");
if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify([]));
}

// Helper: save users
function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Helper: load users
function loadUsers() {
    return JSON.parse(fs.readFileSync(usersFile));
}

// REGISTER
app.post("/register", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) return res.send("missing");

    const users = loadUsers();

    // Check if email already exists
    if (users.find(u => u.email === email)) {
        return res.send("exists");
    }

    users.push({ email, password });
    saveUsers(users);

    res.send("success");
});

// LOGIN
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const users = loadUsers();

    const user = users.find(u => u.email === email);

    if (!user) return res.send("noaccount");

    if (user.password !== password) return res.send("wrong");

    res.send("success");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
