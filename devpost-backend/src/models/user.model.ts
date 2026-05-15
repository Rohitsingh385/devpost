import mongoose, { Document } from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
interface IUserMethods {
    generateAccessToken(): Promise <string>
    isValidPassword(password:string): Promise<boolean>
}
type UserDocument = Document & {
    firstname: string 
    email: string 
    password: string 
} & IUserMethods

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    },
    lastname: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    profileUrl: String,
    bannerUrl: String,
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    Bio: String,
    location: String,
    gender: {
        type: String,
        enum: ['male', 'female', 'others']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})

userSchema.pre('save', async function(next) {
    try{
        if(!this.isModified('password')) return next();

        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt)
       
    }catch(error){
        next(error)
    }
})

userSchema.methods.isValidPassword = async function (password){
    try{
        return await bcrypt.compare(password, this.password)
    }catch(error){
        throw new Error(`password comparison failed`)
    }
}

userSchema.methods.generateAccessToken = async function(){
    console.log(this._id);
    
    return jwt.sign({
        _id: this._id
    },
        process.env.JWT_SECRET as string
    )
}


const userModel = mongoose.model<UserDocument>('User', userSchema)

export default userModel