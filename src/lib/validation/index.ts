import * as z from "zod";

export const signupValidation = z.object({
  name: z
    .string()
    .min(4, "what your name is less than for change your name please")
    .max(20, "i respect your grandpa but dont write his name here please"),
  username: z
    .string()
    .min(5, "Bug username must be at least 5 characters.")
    .max(32, "Bug username must be at most 32 characters."),
  email: z
    .string()
    .min(10, "email must be at least 20 characters.")
    .max(100, "email must be at most 100 characters."),
  password: z
    .string()
    .min(10, "email must be at least 20 characters.")
    .max(100, "email must be at most 100 characters."),
});
