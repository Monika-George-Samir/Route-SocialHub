import * as z from 'zod';


export const changePasswordSchema = z.object({
    password: z
          .string()
          .regex(
            /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
            'Invalid Password',
          ),
    newPassword: z
          .string()
          .regex(
            /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
            'Invalid Password',
          ), 
                
})