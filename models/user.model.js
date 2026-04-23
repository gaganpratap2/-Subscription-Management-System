import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        require : [true , 'UserName is required'],
        trim : true,
        minLength: 6,
        maxLength : 50
    },

    email : {
        type : String,
        require : [true , 'User email is required'],
        unique : true,
        trim : true,
        lowercase : true,
        match : [/\S+@\S+\.\S+/ , 'please fill valid email address'],

    },

    password : {
        type : String,
        require : [true , 'User password is required'],
        minLength : 6,
        maxLength : 80
    }
} , {timestamps : true})

const User = mongoose.model('User' , userSchema);

export default User;

