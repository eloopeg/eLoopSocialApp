// VALIDATION OR Z OR ANY WORD 
import * as validation from "zod"
// * REGISTER SCHEME 
export const registerSchema = validation.object({
  name: validation.string().nonempty("name is required").min(3, "The name must be atleast 3 character") .max(10, "The name must less than 10 character"),
  username: validation.string().nonempty("userName is required").min(3, "all").max(10, "The userName must less than 10 character"),
  email: validation.email("email not valid").nonempty("email is required"),
  dateOfBirth: validation.string().nonempty("Date of Birth is Required"),
  gender : validation.string().nonempty("Gender is Required") , 
  password: validation.string().nonempty("Password is Required").min(6, "password must be atleast 6 characters") , 
  rePassword : validation.string().nonempty("confirm password is required")
}).refine((form) => form.password === form.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"],
});

//* THE TYPE OF THE REGISTER FORMDATA (INPUT VALUES)
export type registerSchemaType = validation.infer<typeof registerSchema>

// ^ LOGIN SCHEME 
export const loginSchema = validation.object({
  email: validation.email("email not valid").nonempty("email is required"),
  password: validation.string().nonempty("Password is Required").min(6, "password must be atleast 6 characters") , 

});

//^ THE TYPE OF THE REGISTER FORMDATA (INPUT VALUES)
export type loginSchemaType = validation.infer<typeof loginSchema>;