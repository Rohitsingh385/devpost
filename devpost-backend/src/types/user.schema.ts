import { z } from "zod"

export const UserSchema = z.object({
    firstname: z.string().min(6),
    lastname: z.string().optional(),
    email: z.string().email(),
    profileUrl: z.string().optional(),
    bannerUrl: z.string().optional(),
    password: z.string().min(8),
    bio: z.string().optional(),
    location: z.string().optional(),
    gender: z.enum(['male', 'female', 'others']).optional(),

})

export type User = z.infer<typeof UserSchema>