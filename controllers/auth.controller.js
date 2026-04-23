import mongoose from "mongoose"
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { JWT_EXPIRE_IN, JWT_SECRET } from "../config/env.js";
import User from "../models/user.model.js";

// what is res body ? ===>> res.body is an object that contains the data that is sent back to the client in response to an HTTP request. It can include various properties such as success, message, and data, which provide information about the outcome of the request and any relevant data that needs to be returned to the client. In this case, res.body is being used to send a JSON response with a success status, a message indicating that the user was created successfully, and a data object containing the token and user information. 


export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();

    try {
        session.startTransaction(); // 🔥 REQUIRED

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email }).session(session);

        if (existingUser) {
            const error = new Error('User Already Exist');
            error.statusCode = 409;
            throw error;
        }

        // HASH PASSWORD
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create(
            [{ name, email, password: hashedPassword }],
            { session }
        );

        const token = jwt.sign(
            { userId: newUsers[0]._id },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRE_IN } // ✅ fix typo here too
        );

        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            success: true,
            message: 'User Created Successfully',
            data: {
                token,
                user: newUsers[0],
            },
        });

    } catch (error) {
        if (session.inTransaction()) {
            await session.abortTransaction(); // ✅ safe abort
        }
        session.endSession();
        next(error);
    }
};



export const signIn = async (req , res , next) => {
    try {
        const { email , password } = req.body;

        const user = await User.findOne({email});

        if(!user){
            const error = new Error('Invalid Credentials');
            error.statusCode = 401;
            throw error;
        }

        const isPasswordValid = await bcrypt.compare(password , user.password);

        if(!isPasswordValid){
            const error = new Error('Invalid Credentials');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign(
            { userId : user._id },
            JWT_SECRET,
            { expiresIn : JWT_EXPIRE_IN }
        );

        res.status(200).json({
            success : true,
            message : 'User Signed In Successfully',
            data : {
                token,
                user
            }
        })


    } catch (error) {
        next(error);
} ;
};


export const signOut = async (req , res , next) => {

}