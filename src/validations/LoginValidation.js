import { object, string, ref } from "yup";

const schema = object({
  username: string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters long")
    .max(15, "Username can't be longer than 15 characters"),
  email: string()
  .required("Email is required")
  .email("email is invalid"),
  password: string()
  .required("Password is required")
  .min(8, "Password must include at least 8 characters")
  .matches(/\d+/, 'Password must contain at least one number'),
  confirmPassword: string()
  .required("Confirm Password is required")
  .oneOf([ref("password"), null], "Confirm Password does not match Password")
});
 
export default schema;