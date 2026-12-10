
const User = require("../model/userModel.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

// REGISTER A NEW USER
const registerUser = async (req, res) => {
    try {
        const {
            username,
            name,
            email,
            password,
            phoneNumber,
            state,
            country,
            profileImage,
            sex,
            dateOfBirth
        } = req.body;

        // Check required fields
        if (
            !username ||
            !name ||
            !email ||
            !password ||
            !phoneNumber ||
            !state ||
            !country ||
            !profileImage ||
            !sex ||
            !dateOfBirth
        ) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        // Check existing email
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // Check existing username
        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(400).json({
                message: "Username already exists"
            });
        }

        // Check existing phone number
        const existingPhoneNumber = await User.findOne({ phoneNumber });
        if (existingPhoneNumber) {
            return res.status(400).json({
                message: "Phone number already exists"
            });
        }

        // Validate password
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = await User.create({
            username,
            name,
            email,
            password: hashedPassword,
            phoneNumber,
            state,
            country,
            profileImage,
            sex,
            dateOfBirth
        });

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                name: newUser.name,
                email: newUser.email,
                phoneNumber: newUser.phoneNumber,
                state: newUser.state,
                country: newUser.country,
                profileImage: newUser.profileImage,
                sex: newUser.sex,
                dateOfBirth: newUser.dateOfBirth
            }
        });

    } catch (error) {
        console.error("Register user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find user and include password
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Check JWT configuration
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing from environment variables");
        }

        // Generate token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "7d"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                name: user.name,
                email: user.email,
                phoneNumber: user.phoneNumber,
                state: user.state,
                country: user.country,
                profileImage: user.profileImage,
                sex: user.sex,
                dateOfBirth: user.dateOfBirth
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// GET ALL USERS
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            count: users.length,
            users
        });

    } catch (error) {
        console.error("Get all users error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// GET USER BY ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User retrieved successfully",
            user
        });

    } catch (error) {
        console.error("Get user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// DELETE USER BY ID
const deleteUserById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.error("Delete user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// UPDATE USER BY ID
const updateUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            username,
            name,
            email,
            phoneNumber,
            state,
            country,
            profileImage,
            sex,
            dateOfBirth
        } = req.body;

        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        // Find user
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check duplicate username
        if (username && username !== user.username) {
            const existingUsername = await User.findOne({ username });

            if (existingUsername) {
                return res.status(400).json({
                    message: "Username already exists"
                });
            }
        }

        // Check duplicate email
        if (email && email !== user.email) {
            const existingEmail = await User.findOne({ email });

            if (existingEmail) {
                return res.status(400).json({
                    message: "Email already exists"
                });
            }
        }

        // Check duplicate phone number
        if (phoneNumber && phoneNumber !== user.phoneNumber) {
            const existingPhone = await User.findOne({ phoneNumber });

            if (existingPhone) {
                return res.status(400).json({
                    message: "Phone number already exists"
                });
            }
        }

        // Update fields
        user.username = username ?? user.username;
        user.name = name ?? user.name;
        user.email = email ?? user.email;
        user.phoneNumber = phoneNumber ?? user.phoneNumber;
        user.state = state ?? user.state;
        user.country = country ?? user.country;
        user.profileImage = profileImage ?? user.profileImage;
        user.sex = sex ?? user.sex;
        user.dateOfBirth = dateOfBirth ?? user.dateOfBirth;

        // Save changes
        await user.save();

        return res.status(200).json({
            message: "User updated successfully",
            user: {
                id: user._id,
                username: user.username,
                name: user.name,
                email: user.email,
                phoneNumber: user.phoneNumber,
                state: user.state,
                country: user.country,
                profileImage: user.profileImage,
                sex: user.sex,
                dateOfBirth: user.dateOfBirth
            }
        });

    } catch (error) {
        console.error("Update user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// EXPORT CONTROLLERS
module.exports = {
    registerUser,
    loginUser,
    getAllUsers,
    getUserById,
    deleteUserById,
    updateUserById
};
