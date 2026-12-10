const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true
        },
         name: {
            type: String,
            required: true,
           
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            unique: false
        },
        phoneNumber: {
            type: String,
            required: true,
            unique: true
        },
        state: {
            type: String,
            required: true
        },
        country: {
            type: String,
            required: true
        },
        profileImage: {
            type: String,
            required: true
        },
        sex: {
            type: String,
            enum: ['male', 'female', 'other'],
            required: true
           
        },
        dateOfBirth: {
            type: Date,
            required: false
    },
},
    {
        timestamps: true
    }
);
module.exports = mongoose.model("User", userSchema);