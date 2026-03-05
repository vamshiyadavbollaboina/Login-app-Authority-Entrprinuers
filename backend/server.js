require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.error("MongoDB Connection Error:", err));

const userSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true, 
        trim: true,
        lowercase: true
    },
    password: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);
User.on('index', (err) => {
    if (err) {
        console.error("Unique Index Creation Failed:", err.message);
        console.log("Tip: Delete existing duplicate users in your database to fix this.");
    } else {
        console.log("Unique Index Synced");
    }
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { message: "Too many login attempts, try again later." }
});

// ===== Registration Route =====
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        const existingUser = await User.findOne({ username: username.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists" });
        }

        // 2. Hash and Save
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ 
            username: username.toLowerCase(), 
            password: hashedPassword 
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });

    } catch (err) {
        // 3. Catch MongoDB unique constraint error (Code 11000)
        if (err.code === 11000) {
            return res.status(400).json({ message: "Username already exists" });
        }
        console.error("Registration Error:", err);
        res.status(500).json({ message: "Internal server error" });
    }
});

// ===== Login Route =====
app.post('/login', loginLimiter, async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username: username.toLowerCase() });

        if (user && await bcrypt.compare(password, user.password)) {
            return res.status(200).json({ message: "Login successful", username: user.username });
        }

        res.status(401).json({ message: "Invalid username or password" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
});

app.get('/', (req, res) => res.send('Server is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));