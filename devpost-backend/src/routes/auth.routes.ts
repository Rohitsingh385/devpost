import { Router } from "express"
import type { Request, Response } from "express"
import userModel from "../models/user.model.js"
import { UserSchema, type User } from "../types/user.schema.js"

const router = Router();

router.post("/signup", async (req: Request, res: Response) => {
    const result = UserSchema.safeParse(req.body)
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

router.post("/login", (req, res) => {

})

export default router;