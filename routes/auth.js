import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/User.js"
import auth from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/", async (req, res) => {
    try {
        const { name ,email, password } = req.body;
        if(!name || !email || !password ) {
            return res.status(400).json({ message: "All fields are required"})
        }

        const existing = await User.findOne({ email })
        if(existing) return res.status(400).json({ message: "User already exists"})

        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);

        const user = new User({ name, email, password: hashed})
        await user.save();

        return res.status(201).json({ message: "User registered "})
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Server error"})
    }    
})


router.post("/login", async (req,res) => {
    try {
        const { email, password } = req.body;
        if(!email || !password) return res.status(400).json({message: "All fields are required"})

        
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({ message: "Invalid credentails"})

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({ message: "Invalid credentials"});

        const payload = { id: user._id }
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d'})

        return res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Server error"})
    }
})

router.get("/profile", auth , async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if(!user) return res.status(404).json({ message: "User not found"})
        res.json(user)
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Server error"})
    }
})

export default router;