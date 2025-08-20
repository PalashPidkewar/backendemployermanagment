import UserAuth from "../models/Authmodels.js";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt'

export const Registration = async (req, res) => {

    try {
        const { Name, Email, password, role } = req.body;

        const PresentEmail = await UserAuth.findOne({ Email })
        if (PresentEmail) {
            return res.status(400).json({ msg: "this Email user Allready present" })
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user object
        const newUser = await UserAuth.create({
            Name: Name,
            Email: Email,
            password: hashedPassword,
            role,

        });

        // Save user
        await newUser.save();

        res.status(201).json({
            message: 'User registered successfully',
            success: true
        });




    } catch (error) {
        return res.status(500).json({
            msg: error.message || "Something went wrong",
            success: false
        });
    }


}
export const Login = async (req, res) => {
    try {
        const { Email, password } = req.body;

        const user = await UserAuth.findOne({ Email });

        if (!user) {
            return res.status(409).json({ msg: "Invalid user. Please register first." });
        }

        const isMatch = await bcrypt.compare(password, user.password); // ✅ fixed here

        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: { name: user.Name, role: user.role }
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message || "Login failed",
            success: false
        });
    }
};



export const passwordReset = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;

        // const user = await UserAuth.findById(req.user.id);
        const user = await UserAuth.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }

        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: "Old password is incorrect" });
        }

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedNewPassword;
        await user.save();

        res.status(200).json({ msg: "Password updated successfully", success: true });

    } catch (error) {
        res.status(500).json({ msg: error.message || "Password reset failed", success: false });
    }
};


