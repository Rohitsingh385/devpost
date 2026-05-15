import { Router } from "express"
import type { Request, Response } from "express"
import userModel from "../models/user.model.js"
import { SignupSchema, LoginSchema, type User } from "../types/user.schema.js"

const router = Router();

router.post("/signup", async (req: Request, res: Response) => {
    const result = SignupSchema.safeParse(req.body)
    if (!result.success) {
        return res.status(400).json({ 
            message: "validation failed",
            errors: result.error.flatten()
        })
    } else {
        const { firstname, lastname, email, password} = result.data;

        const existing = await userModel.findOne({ email: email })
        if (existing) {
            return res.status(409).json({ message: "email already exists" })

        }
        const newUser = new userModel({
            firstname,
            lastname,
            email,
            password
        })
        await newUser.save()
        const token = await newUser.generateAccessToken()
        return res.status(201).json({
            user: { firstname, lastname, email },
            token
        })
    }

})

router.post("/login", async(req: Request, res: Response) => {
    const result = LoginSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            message: "400",
            errors: result.error.flatten()
        })
    }
    const {email, password} = result.data;
    const user = await userModel.findOne({ email: email})
    if(!user){
        return res.status(404).json({message: 'wrong e-mail ID'})
    }

    const isMatch = await user.isValidPassword(password);
    if(!isMatch){
        return res.status(401).json({message: 'wrong password'})
    }
    const token = await user.generateAccessToken()

    
    return res.status(200).json({
        user: {
            firstname: user.firstname,
            email: user.email
        },
        token

    })
    

})

export default router;