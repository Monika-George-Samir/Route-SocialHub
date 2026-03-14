import * as z from 'zod';


export const loginSchema = z
  .object({
    email: z.email('Invalid Email'),
    password: z
      .string()
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        'Invalid Password',
      ),
  });
