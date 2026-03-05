import e from "express";
import mongoose, {Schema} from "mongoose";

import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";  
const userSchema = new Schema({
    avatar: {
        type: {
            url: String,
            location: String
        },
        default: {
            url: "https://placehold.co/200x200",
            location: ""
        }
    },
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    fullName: {
        type: String,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters long"]
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    refreshTokens: {
        type: [String],
        default: []
    },
    forgetPasswordToken: {
        type: String,
        default: null
    },
    forgetPasswordTokenExpiry: {
        type: Date,
        default: null
    },
    emailVerificationToken: {
        type: String,
        default: null
    },
    emailVerificationTokenExpiry: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
}) 

userSchema.pre("save", async(next) => {
if(!this.isModified("password"))
    return next();
    this.password = await bycrypt.hash(this.password, 10)
    next();
    
});

userSchema.methods.isPasswordCorrect = async function (password) {
   return await bycrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
        _id: this._id,
        email: this.email
        ,username: this.username}, 
        process.env.ACCESS_TOKEN_SECRET,
         {expiresIn: process.env.ACCESS_TOKEN_EXPIRY}
        )
}

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign({userId: this._id,email: this.email,username: this.username}, process.env.REFRESH_TOKEN_SECRET, {expiresIn: process.env.REFRESH_TOKEN_EXPIRY})
}
userSchema.methods.generateTemporaryToken = function (type) {
    const unHashedToken = crypto.randomBytes(20).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(unHashedToken).digest("hex");
}

export const user = mongoose.model("User", userSchema); 