import * as z from 'zod';


export const addCommentSchema = z
  .object({
    content: z.string().nonempty("Comment Shouldn't Be Empty").max(255,"max char 255")
  });
