const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")
const User = require('../models/user')





class AuthController {
    static register = async (req, res) => {
        try {

            // res.send("hello")
            // res.send(req.body)
            const { name, email, password } = req.body

            const hashed = await bcrypt.hash(password, 10)
            const admin = await User.create({ name, email, password: hashed, role: "admin" })
            return res.status(201).json({ message: "Admin Registered", adminId: admin._id })

        } catch (error) {
            // console.error(error)
            res.status(500).send({ error: 'Server error' })
        }
    }

    static login = async (req, res) => {
        try {
            // res.send(req.body)
            const { email, password } = req.body
            const user = await User.findOne({ email })
            // console.log(user)
            if (!user) {
                return res.status(400).json({ message: "User Not Found" })
            }

            const isMatch = await bcrypt.compare(password, user.password)
            // console.log(isMatch)
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid Credentials" })
            }

            const token = jwt.sign(
                { id: user._id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            )
            console.log(token)

            //http only cookie
            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 24 * 60 * 60 * 1000
            })

            res.status(200).json({
                message: "login Successfull",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            })



        } catch (error) {
            console.log(error)
            res.status(500).json({ message: "server error" })
        }
    }

    //logout
    static logout = async (req, res) => {
        res.clearCookie("token")
        res.status(200).json({ message: "Logout Successfull" })
    }

    static changePassword = async (req, res) => {
        try {
            // res.send("hello")
            const { oldPassword, newPassword } = req.body
            // console.log(req.body)
            const userId = req.user.id
            // console.log(userId)

            const user = await User.findById(userId)
            //console.log(user)
            if (!user) {
                return res.status(404).json({ message: "User Not Found" })
            }

            //old password check
            const isMatch = await bcrypt.compare(oldPassword, user.password)
            if (!isMatch) {
                return res.status(401).json({ message: "old Password Incorrect" })
            }

            //new password hashed
            const hashePassword = await bcrypt.hash(newPassword, 10)
            //update password
            user.password = hashePassword
            await user.save()

            res.status(200).json({ message: "Password Updated Successfully" })



        } catch (error) {
            return res.status(500).json({ message: "servor error" })
        }
    }

    // ✅ PROFILE API (AUTO LOGIN)
    static profile = async (req, res) => {
        try {
            // authMiddleware se user aa raha hai
            const userId = req.user.id;

            const user = await User.findById(userId).select("-password");

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.status(200).json({
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Server error" });
        }
    };

}

module.exports = AuthController