import mongoose, {Schema, schema} from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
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
            lowercase: true,
            trim: true
        },
        fullName: {
            type: String,
            required: true,
            trim: true,
            index: true
        },
        avatar: {
            type: String,  //cloudanary url
            required: true

        },
        coverimage: {
            type: string,
        },
        watchhistory: {
            type: Schema.Types,ObjectId,
            ref: "Video"
        },
        password: {
            type: String,
            required: [true,'Password is required']
        },
        refteshtoken: {
            type: String

        },


},
{
    timestamps: true
})

userSchema.pre("Save", function async(next) {
    if(!this.Modified("password")) return next();
    this.password = bcrypt.hash(this.password, 10)
    next()
    
})

userSchema.methods.isPasswordCorrect = async function (password) {
   return await bcrypt.compare(password, this.password)
    
}

userSchema.methods.generatedAcessToken = function (){
    return jwt.sign({
        _id: this._id,
        email: this.email,
        username: this.username,
        fullName: this.fullName
    },
process.env.ACESS_TOKEN_SECRET,
{
    expiresIn: process.env.ACESS_TOKEN_EXPIRY
})
}
userSchema.method.generateRefreshToken = function(){
    return jwt.sign({
        _id: this._id,
    },
process.env.REFRESH_TOKEN_SECRET,
{
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY
})

}

export const User = mongoose.model("User",userSchema)