import { User } from "../models/user.model.js"

const registerUser = async (req, res) => {
    try {
        const { username, email, fullName, password } = req.body

        if (!username || !email || !fullName || !password) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        })

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            })
        }

        await User.create({
            username,
            email,
            fullName,
            password
        })

        return res.status(201).json({
            message: "User registered successfully"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Something went wrong"
        })
    }
}

export { registerUser }