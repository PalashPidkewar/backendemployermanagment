import mongoose from "mongoose";

const Schema = mongoose.Schema;

const AuthModel = new Schema({

    Name: {
        type: String,
        set: (value) => {
            if (!value) return value;
            return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
        },
    },
    Email: {
        type: String
    },
    password: {
        type: String,
    },

      role: {
        type: String,
        enum: ["user", "admin"], // restrict to either 'user' or 'admin'
        default: "user",         // default value
    },



})

const UserAuth = mongoose.model('AuthUser', AuthModel);

export default UserAuth