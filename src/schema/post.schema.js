import * as z from 'zod';
export const MAX_CHAR = 500;


export const postSchema = z.object({
  body: z
    .string()
    .min(1, 'at least one char')
    .max(
      MAX_CHAR,
      `Maximum ${MAX_CHAR} Characters Allowed`,
    ),
  image: z.any().optional(),
});
